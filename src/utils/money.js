// Amounts are integers in the smallest unit (paise), so sums stay exact.
export const currencies = {
  INR: { label: 'Indian rupee (₹)', locale: 'en-IN' },
  USD: { label: 'US dollar ($)', locale: 'en-US' },
  EUR: { label: 'Euro (€)', locale: 'en-IE' },
  GBP: { label: 'British pound (£)', locale: 'en-GB' },
}

let whole
let exact
let compact

// Changes the display symbol only. Stored amounts are not converted.
export function setCurrency(code) {
  const { locale } = currencies[code] ?? currencies.INR
  const currency = currencies[code] ? code : 'INR'
  whole = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 })
  exact = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2 })
  compact = new Intl.NumberFormat(locale, { style: 'currency', currency, notation: 'compact', minimumFractionDigits: 0, maximumFractionDigits: 1 })
}
setCurrency('INR')

// Paise are shown only when there are some: ₹1,500 but ₹1,250.50.
export const formatMoney = (minor) => (minor % 100 ? exact : whole).format(minor / 100)
export const formatShort = (minor) => compact.format(minor / 100)

// Returns paise, or null when the text isn't a valid amount.
export function parseAmount(text, { allowZero = false } = {}) {
  const clean = String(text).replaceAll(',', '').trim()
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(clean)) return null
  const minor = Math.round(Number(clean) * 100)
  return minor > 0 || allowZero ? minor : null
}
