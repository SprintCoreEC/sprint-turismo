import { AppState } from "react-native";
/** Coalesces bursts of realtime events and refreshes again only when needed. */
export function createRealtimeRefresh(refresh: () => void | Promise<void>, delayMs = 180) {
  let disposed = false; let timer: ReturnType<typeof setTimeout> | undefined; let running = false; let dirty = false;
  const schedule = () => { if (disposed || AppState.currentState !== "active") return; if (timer) clearTimeout(timer); timer = setTimeout(async () => { if (running) { dirty = true; return; } running = true; try { await refresh(); } finally { running = false; if (dirty) { dirty = false; schedule(); } } }, delayMs); };
  return { schedule, dispose() { disposed = true; if (timer) clearTimeout(timer); } };
}
