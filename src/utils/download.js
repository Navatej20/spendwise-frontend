export function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const link = Object.assign(document.createElement('a'), { href: url, download: filename })
  link.click()
  URL.revokeObjectURL(url)
}

// Quotes every cell, and stops spreadsheet apps treating text as a formula.
export const toCsv = (rows) =>
  rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`).join(','),
    )
    .join('\r\n')
