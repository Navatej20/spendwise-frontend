// crypto.randomUUID only exists on localhost and https, so this works everywhere.
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
