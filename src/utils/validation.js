export const emailError = (value) => (/^\S+@\S+\.\S+$/.test(value.trim()) ? '' : 'Enter a valid email address.')

export const passwordError = (value) =>
  value.length >= 8 && /[a-z]/i.test(value) && /\d/.test(value)
    ? ''
    : 'Use at least 8 characters, with a letter and a number.'

// Drops empty messages; returns true when nothing is wrong.
export const compact = (errors) => Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
export const isClean = (errors) => Object.keys(errors).length === 0
