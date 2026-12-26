// The only module that reads or writes LocalStorage.
const PREFIX = 'spendwise:'

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      return raw === null ? fallback : JSON.parse(raw)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
      return true
    } catch {
      return false // storage full or blocked
    }
  },
  // Copies an unreadable value aside so it isn't lost when new data is saved.
  keepCopy(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      if (raw !== null) localStorage.setItem(`${PREFIX}${key}:damaged`, raw)
    } catch {
      // storage full or blocked: nothing more we can do
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key)
    } catch {
      // storage blocked: nothing to remove
    }
  },
}
