import { useSyncExternalStore } from "react";

/* Small shared "desk" state: the lamp (night mode), sound, and whether this is a return visit.
   Stored in the visitor's browser only, and every read/write is guarded. */

type Desk = { night: boolean; sound: boolean };

const get = (k: string, d: boolean) => {
  try {
    const v = localStorage.getItem(k);
    return v === null ? d : v === "1";
  } catch {
    return d;
  }
};

let state: Desk = { night: get("desk-night", false), sound: get("desk-sound", false) };
const subs = new Set<() => void>();

function apply() {
  if (typeof document !== "undefined") document.documentElement.classList.toggle("night", state.night);
}
apply();

export function setDesk(patch: Partial<Desk>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem("desk-night", state.night ? "1" : "0");
    localStorage.setItem("desk-sound", state.sound ? "1" : "0");
  } catch {
    /* storage unavailable — fine */
  }
  apply();
  subs.forEach((f) => f());
}

export function useDesk() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => state,
  );
}

/* Return visits: counted once per browser session. */
let visits = 1;
try {
  visits = Number(localStorage.getItem("desk-visits") ?? "0");
  if (!sessionStorage.getItem("desk-counted")) {
    visits += 1;
    localStorage.setItem("desk-visits", String(visits));
    sessionStorage.setItem("desk-counted", "1");
  }
} catch {
  visits = 1;
}
export const isReturnVisit = visits >= 2;

/* A soft "pop" — only when the visitor has switched sound on. */
let ctx: AudioContext | null = null;
export function pop(pitch = 1) {
  if (!state.sound) return;
  try {
    ctx ??= new AudioContext();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(820 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(180 * pitch, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.14);
  } catch {
    /* no audio — fine */
  }
}
