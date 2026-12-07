import AsyncStorage from "@react-native-async-storage/async-storage";

import type { LaneStop } from "../types";

const STORAGE_KEY = "ngenge.lane.stops.v1";

type LaneListener = (stops: LaneStop[]) => void;

let memory: LaneStop[] | null = null;
let loadPromise: Promise<LaneStop[]> | null = null;
let queue: Promise<unknown> = Promise.resolve();
const listeners = new Set<LaneListener>();

function seedStops(): LaneStop[] {
  return [{ id: "lane-stop-1", place: 1, down: true }];
}

function isLaneStop(value: unknown): value is LaneStop {
  if (!value || typeof value !== "object") return false;
  const row = value as Partial<LaneStop>;
  return typeof row.id === "string" && row.id.length > 0 && typeof row.place === "number" && Number.isFinite(row.place) && typeof row.down === "boolean";
}

function snapshot(): LaneStop[] {
  return memory ? memory.map((stop) => ({ ...stop })) : seedStops();
}

function emit(): void {
  const next = snapshot();
  listeners.forEach((listener) => listener(next));
}

async function persist(stops: LaneStop[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stops));
  } catch {
    // Keep the in-memory lane if the device store misses a write.
  }
}

async function readStops(): Promise<LaneStop[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedStops();
      memory = seeded;
      await persist(seeded);
      return snapshot();
    }
    const parsed: unknown = JSON.parse(raw);
    const rows = Array.isArray(parsed) ? parsed.filter(isLaneStop) : [];
    memory = rows.length > 0 ? rows.map((stop) => ({ ...stop })) : seedStops();
    if (rows.length === 0) await persist(memory);
    return snapshot();
  } catch {
    memory = seedStops();
    return snapshot();
  }
}

export function loadLaneStops(): Promise<LaneStop[]> {
  if (!loadPromise) {
    loadPromise = readStops();
  }
  return loadPromise;
}

export function currentLaneStops(): LaneStop[] {
  return snapshot();
}

export function listenLaneStops(listener: LaneListener): void {
  listeners.add(listener);
}

export function unlistenLaneStops(listener: LaneListener): void {
  listeners.delete(listener);
}

function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const run = queue.then(job, job);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function addLaneStop(): Promise<LaneStop[]> {
  return enqueue(async () => {
    const current = memory ?? (await loadLaneStops());
    const place = current.reduce((max, stop) => Math.max(max, stop.place), 0) + 1;
    const next = [...current.map((stop) => ({ ...stop })), { id: `lane-stop-${place}`, place, down: true }];
    memory = next;
    await persist(next);
    emit();
    return snapshot();
  });
}

export function liftLaneStop(): Promise<LaneStop[]> {
  return enqueue(async () => {
    const current = memory ?? (await loadLaneStops());
    let found = -1;
    for (let index = current.length - 1; index >= 0; index -= 1) {
      if (current[index]?.down) {
        found = index;
        break;
      }
    }
    if (found < 0) return snapshot();
    const next = current.map((stop, index) => (index === found ? { ...stop, down: false } : { ...stop }));
    memory = next;
    await persist(next);
    emit();
    return snapshot();
  });
}

void loadLaneStops();
