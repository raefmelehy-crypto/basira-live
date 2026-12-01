import {MEMORY_COUNT} from './core.js';
const validIndex=value=>/^(0|[1-9][0-9]*)$/.test(String(value))&&Number(value)<MEMORY_COUNT;
const LEGACY_KEY = 'basira-v1';
const PREFIX = 'basira-attempt:';
const tracks = new Set(['memory', 'events', 'patterns', 'behavior', 'forecast', 'updates']);

function validEntry(entry) {
  return entry && tracks.has(entry.skill) && typeof entry.correct === 'boolean';
}

function validSchedule(schedule) {
  return Number.isInteger(schedule?.stage) && schedule.stage >= 0 &&
    schedule.stage <= 4 && Number.isFinite(schedule.due) && schedule.due >= 0;
}

export function loadState(storage) {
  const state = { history: [], memory: {}, warning: false };
  try {
    let legacy;
    try {
      legacy = JSON.parse(storage.getItem(LEGACY_KEY));
    } catch {
      state.warning = true;
    }
    if (Array.isArray(legacy?.history)) {
      state.history = legacy.history.filter(validEntry);
    }
    for (const [index, schedule] of Object.entries(legacy?.memory ?? {})) {
      if (validIndex(index) && validSchedule(schedule)) {
        state.memory[index] = schedule;
      }
    }
    const attempts = [];
    for (let index = 0; index < storage.length; index++) {
      const key = storage.key(index);
      if (!key?.startsWith(PREFIX)) continue;
      try {
        const entry = JSON.parse(storage.getItem(key));
        if (validEntry(entry) && typeof entry.id === 'string' && Number.isFinite(entry.at) &&
            Number.isInteger(entry.difficulty) && entry.difficulty >= 1 &&
            entry.difficulty <= 3) attempts.push(entry);
      } catch {
        state.warning = true;
      }
    }
    attempts.sort((left, right) => left.at - right.at || left.id.localeCompare(right.id));
    state.history.push(...attempts);
    for (const entry of attempts) {
      if (validIndex(entry.memoryIndex) &&
          validSchedule(entry.schedule)) {
        state.memory[entry.memoryIndex] = entry.schedule;
      }
    }
  } catch {
    state.warning = true;
  }
  return state;
}

// Each attempt has its own key so concurrent tabs do not replace one another's answers.
export function storeAttempt(storage, entry) {
  const attempt = {
    ...entry,
    id: crypto.randomUUID(),
    at: Date.now()
  };
  storage.setItem(PREFIX + attempt.id, JSON.stringify(attempt));
  return attempt;
}
