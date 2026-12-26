// Hashing keeps passwords out of plain text. It is NOT real security: anyone
// with access to this browser can still read or edit LocalStorage.
const toHex = (buffer) => Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')

export const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)))

export async function hashSecret(secret, salt) {
  if (!crypto.subtle) throw new Error('Open the app on localhost or https to use accounts.')
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100_000 },
    key,
    256,
  )
  return toHex(bits)
}
