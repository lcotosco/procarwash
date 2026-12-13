export const PUSH_TIMEOUT = 30_000;
export const READY_MESSAGE = 'Tu vehículo está listo para recoger.';

export function notifications({ db, clock, providers, realtime }) {
  const client = (id) => db.get('SELECT id, phone, push_enabled FROM clients WHERE id = ?', id);
  const record = (eventId, channel, clientId, message) =>
    db.run('INSERT OR IGNORE INTO notifications VALUES (?, ?, ?, ?, ?)', eventId, channel, clientId, message, clock.now());

  function sms(eventId, target, message) {
    if (!record(eventId, 'sms', target.id, message).changes) return;
    providers.sendSms(target.phone, message);
  }

  return {
    /** Aviso de "Listo para recoger": push y, si no se puede, SMS. Nunca ambos. */
    ready(eventId, clientId) {
      if (!db.run('INSERT OR IGNORE INTO events VALUES (?)', eventId).changes) return; // reproceso
      const target = client(clientId);
      if (!target.push_enabled) return sms(eventId, target, READY_MESSAGE);

      const signal = { aborted: false };
      let done = false;
      const fallback = () => {
        if (done) return;
        done = true;
        signal.aborted = true; // el push que llegue tarde no se entrega
        sms(eventId, target, READY_MESSAGE);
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
