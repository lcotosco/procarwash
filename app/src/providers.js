// Proveedores externos SIMULADOS (correo, SMS y push). En producción se reemplazan
// por adaptadores reales que respeten estas mismas tres funciones.

export function createProviders({ clock, log = () => {} }) {
  const emails = [];
  const sms = [];
  const push = []; // avisos realmente entregados al móvil
  // mode: 'ok' | 'error' | 'silent' | 'late' (responde con éxito pasado delayMs)
  const pushConfig = { mode: 'ok', delayMs: 35_000 };
  // Fallos simulados: `failures` es la cantidad de envíos que fallan antes de aceptar.
  const emailConfig = { failures: 0 };
  const smsConfig = { failures: 0 };
  const receiptConfig = { mode: 'ok' }; // 'ok' | 'error'
  const receipts = [];

  return {
    emails, sms, push, pushConfig, emailConfig, smsConfig, receiptConfig, receipts,
    printReceipt(receipt) {
      if (receiptConfig.mode === 'error') throw new Error('receipt service 503');
      receipts.push(receipt);
      log(`[boleta] ${receipt.number}`);
    },
    sendEmail(to, subject, text) {
      if (emailConfig.failures > 0) {
        emailConfig.failures--;
        log(`[correo] fallo simulado | ${to} | ${subject}`);
        throw new Error('email provider 503');
      }
      emails.push({ to, subject, text, at: clock.now() });
      log(`[correo] ${to} | ${subject} | ${text}`);
    },
    sendSms(to, message) {
      if (smsConfig.failures > 0) {
        smsConfig.failures--;
        log(`[sms] fallo simulado | ${to}`);
        throw new Error('sms provider 503');
      }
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
