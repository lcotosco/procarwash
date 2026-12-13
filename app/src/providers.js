// Proveedores externos SIMULADOS (correo, SMS y push). En producción se reemplazan
// por adaptadores reales que respeten estas mismas tres funciones.

export function createProviders({ clock, log = () => {} }) {
  const emails = [];
  const sms = [];
  const push = []; // avisos realmente entregados al móvil
  // mode: 'ok' | 'error' | 'silent' | 'late' (responde con éxito pasado delayMs)
  const pushConfig = { mode: 'ok', delayMs: 35_000 };

  return {
    emails, sms, push, pushConfig,
    sendEmail(to, subject, text) {
      emails.push({ to, subject, text, at: clock.now() });
      log(`[correo] ${to} | ${subject} | ${text}`);
    },
    sendSms(to, message) {
      sms.push({ to, message, at: clock.now() });
      log(`[sms] ${to} | ${message}`);
    },
    /** `signal.aborted` indica al proveedor que descarte el aviso (TTL vencido). */
    sendPush(clientId, message, signal = { aborted: false }) {
      const deliver = () => {
        if (signal.aborted) return false;
        push.push({ clientId, message, at: clock.now() });
        log(`[push] cliente ${clientId} | ${message}`);
        return true;
      };
      if (pushConfig.mode === 'error') return Promise.reject(new Error('push provider 503'));
      if (pushConfig.mode === 'silent') return new Promise(() => {});
      if (pushConfig.mode === 'late') return new Promise((resolve) => clock.setTimeout(() => resolve(deliver()), pushConfig.delayMs));
      return Promise.resolve(deliver());
    },
  };
}
