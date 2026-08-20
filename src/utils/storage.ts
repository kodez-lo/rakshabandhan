export interface RakhiProfile {
  yourName?: string;
  siblingName?: string;
  message?: string;
  relationship?: string;
  theme?: string;
  rakhiId?: string;
}

const PROFILE_KEY = 'rakhiverse-profile';
const MEMORY_KEY = 'rakhiverse-memories';

export function readProfile(): RakhiProfile {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeProfile(patch: RakhiProfile): RakhiProfile {
  const next = { ...readProfile(), ...patch };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Storage is optional in private mode or when quota is unavailable.
    }
  }
  return next;
}

export function readMemories<T>(): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MEMORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeMemories<T>(memories: T[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MEMORY_KEY, JSON.stringify(memories));
  } catch {
    // Storage is optional.
  }
}

export function dispatchProfileUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('rakhiverse-profile-updated'));
  }
}

export function dispatchToast(message: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('rakhiverse-toast', { detail: message }));
  }
}
