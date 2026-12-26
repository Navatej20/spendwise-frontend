import { newId } from '../utils/id'
import { hashSecret, newSalt } from './password'
import { storage } from './storage'

export const securityQuestions = [
  'What was the name of your first school?',
  'What was your childhood nickname?',
  'In which city were you born?',
  'What is your favourite book?',
]

export const DEMO_EMAIL = 'aarav@example.com'

export const getUsers = () => {
  const users = storage.get('users', [])
  return Array.isArray(users) ? users.filter((u) => u?.id && typeof u.name === 'string' && typeof u.email === 'string') : []
}
const saveUsers = (users) => {
  if (!storage.set('users', users)) throw new Error('Could not save. Browser storage is full or blocked.')
}
const normalizeEmail = (email) => email.trim().toLowerCase()
const normalizeAnswer = (answer) => answer.trim().toLowerCase()

export const findByEmail = (email) => getUsers().find((u) => u.email === normalizeEmail(email))

export async function createUser({ name, email, password, question, answer }) {
  const salt = newSalt()
  const user = {
    id: newId(),
    name: name.trim(),
    email: normalizeEmail(email),
    salt,
    passwordHash: await hashSecret(password, salt),
    question,
    answerHash: await hashSecret(normalizeAnswer(answer), salt),
  }
  if (findByEmail(user.email)) throw new Error('An account with this email already exists.')
  saveUsers([...getUsers(), user])
  return user
}

export async function verifyLogin(email, password) {
  const user = findByEmail(email)
  if (!user || (await hashSecret(password, user.salt)) !== user.passwordHash) {
    throw new Error('Email or password is incorrect.')
  }
  return user
}

export async function resetPassword(email, answer, password) {
  const user = findByEmail(email)
  if (!user || (await hashSecret(normalizeAnswer(answer), user.salt)) !== user.answerHash) {
    throw new Error('That answer does not match.')
  }
  await setPassword(user.id, password)
}

export async function setPassword(id, password) {
  const user = getUsers().find((u) => u.id === id)
  const passwordHash = await hashSecret(password, user.salt)
  saveUsers(getUsers().map((u) => (u.id === id ? { ...u, passwordHash } : u)))
}

export function updateUser(id, { name, email }) {
  const clean = { name: name.trim(), email: normalizeEmail(email) }
  if (getUsers().some((u) => u.id !== id && u.email === clean.email)) {
    throw new Error('Another account already uses this email.')
  }
  saveUsers(getUsers().map((u) => (u.id === id ? { ...u, ...clean } : u)))
}

export function removeUser(id) {
  saveUsers(getUsers().filter((u) => u.id !== id))
  storage.remove(`data:${id}`)
}
