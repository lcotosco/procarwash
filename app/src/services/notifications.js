export const PUSH_TIMEOUT = 30_000;
export const READY_MESSAGE = 'Tu vehículo está listo para recoger.';
const SMS_ATTEMPTS = 3; // 1 envío + 2 reintentos

export function notifications({ db, clock, providers, realtime }) {
  const client = (id) => db.get('SELECT id, phone, push_enabled FROM clients WHERE id = ?', id);
  const record = (eventId, channel, clientId, message) =>
    db.run('INSERT OR IGNORE INTO notifications VALUES (?, ?, ?, ?, ?)', eventId, channel, clientId, message, clock.now());

  /** SMS con hasta 2 reintentos. Devuelve si el proveedor lo aceptó. */
  function sms(eventId, target, message) {
    if (db.get("SELECT 1 FROM notifications WHERE event_id = ? AND channel = 'sms'", eventId)) return true; // ya enviado
    for (let attempt = 0; attempt < SMS_ATTEMPTS; attempt++) {
      try {
        providers.sendSms(target.phone, message);
        record(eventId, 'sms', target.id, message);
        return true;
      } catch { /* se reintenta */ }
    }
    return false;
  }

  /** Si no se pudo avisar por ningún medio, caja lo marca para avisar en persona. */
  const unreachable = (reservationId) =>
    db.run("UPDATE attentions SET notice = 'AVISO_NO_ENTREGADO' WHERE reservation_id = ?", reservationId);

  return {
    /**
     * Aviso de "Listo para recoger": push y, si no se puede, SMS. Nunca ambos.
     * `round` crece cuando el administrador corrige la atención, para avisar de nuevo.
     */
    ready(reservationId, clientId, round = 0) {
      const eventId = `ready:${reservationId}:${round}`;
      if (!db.run('INSERT OR IGNORE INTO events VALUES (?)', eventId).changes) return; // reproceso
      const target = client(clientId);
      const viaSms = () => { if (!sms(eventId, target, READY_MESSAGE)) unreachable(reservationId); };
      if (!target.push_enabled) return viaSms();

      const signal = { aborted: false };
      let done = false;
      const fallback = () => {
        if (done) return;
        done = true;
        signal.aborted = true; // el push que llegue tarde no se entrega
        viaSms();
      };
      const cancelTimer = clock.setTimeout(fallback, PUSH_TIMEOUT);
      providers.sendPush(clientId, READY_MESSAGE, signal).then((delivered) => {
        if (done || !delivered) return;
        done = true;
        cancelTimer();
        record(eventId, 'push', clientId, READY_MESSAGE);
        realtime.emit(clientId, { type: 'notification', message: READY_MESSAGE });
      }, () => { cancelTimer(); fallback(); });
    },

    /** Aviso solo por push (por ejemplo, una corrección del administrador). */
    push(eventId, clientId, message) {
      const target = client(clientId);
      record(eventId, 'push', clientId, message);
      realtime.emit(clientId, { type: 'notification', message });
      if (target.push_enabled) providers.sendPush(clientId, message).catch(() => {});
    },

    /** Reasignación o cancelación por baja de lavador: push y SMS. */
    broadcast(eventId, clientId, message) {
      const target = client(clientId);
      sms(eventId, target, message);
      providers.sendPush(clientId, message).then((delivered) => {
        if (delivered) record(eventId, 'push', clientId, message);
      }, () => {});
      realtime.emit(clientId, { type: 'notification', message });
    },
  };
}
