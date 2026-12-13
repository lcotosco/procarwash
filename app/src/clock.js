// Todas las reglas usan la hora de Perú (UTC-5, sin horario de verano).
const OFFSET = 5 * 3600_000;
export const MINUTE = 60_000;

/** 'AAAA-MM-DD' + hora entera -> epoch ms */
export const slotStart = (date, hour) => Date.parse(`${date}T${String(hour).padStart(2, '0')}:00:00-05:00`);
/** 'AAAA-MM-DD HH:MM[:SS]' (hora Perú) -> epoch ms */
export const peru = (text) => Date.parse(`${text.replace(' ', 'T')}-05:00`);
export const peruDate = (ms) => new Date(ms - OFFSET).toISOString().slice(0, 10);
export const peruDateTime = (ms) => new Date(ms - OFFSET).toISOString().slice(0, 16).replace('T', ' ');
export const floorMinute = (ms) => Math.floor(ms / MINUTE) * MINUTE;

export function systemClock() {
  return {
    now: () => Date.now(),
    setTimeout(fn, ms) {
      const timer = setTimeout(fn, ms);
      timer.unref();
      return () => clearTimeout(timer);
    },
  };
}

/** Reloj controlable para el entorno de pruebas. */
export function fakeClock(start = peru('2026-12-14 08:00')) {
  let now = start;
  let timers = [];
  const settle = () => new Promise((r) => setImmediate(r));
  return {
    now: () => now,
    set(text) { now = typeof text === 'number' ? text : peru(text); },
    setTimeout(fn, ms) {
      const timer = { at: now + ms, fn };
      timers.push(timer);
      return () => { timers = timers.filter((t) => t !== timer); };
    },
    async advance(ms) {
      const end = now + ms;
      await settle();
      for (;;) {
        const next = timers.filter((t) => t.at <= end).sort((a, b) => a.at - b.at)[0];
        if (!next) break;
        timers = timers.filter((t) => t !== next);
        now = next.at;
        next.fn();
        await settle();
      }
      now = end;
      await settle();
    },
  };
}
