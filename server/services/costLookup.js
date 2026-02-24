import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

let prices = null

function loadPrices() {
  if (prices) return prices
  const p = path.join(__dirname, '..', 'data', 'materials-prices.json')
  const raw = fs.readFileSync(p, 'utf-8')
  prices = JSON.parse(raw)
  return prices
}

/**
 * Normalize material name for lookup: lowercase, collapse spaces, remove common suffixes.
 */
function normalizeKey(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\s*\d+\s*%\s*$/i, '')
}

/**
 * Find best matching price for a material line. Returns unitPrice or 0 if not found.
 */
export function lookupUnitPrice(name, unit) {
  const table = loadPrices()
  const normName = normalizeKey(name)
  const normUnit = (unit || '').toLowerCase().trim()

  // Exact match on normalized "key" and unit
  const exact = table.find(
    (row) => normalizeKey(row.key) === normName && row.unit.toLowerCase() === normUnit
  )
  if (exact) return exact.unitPrice

  // Partial: key contains or is contained by normName
  const partial = table.find((row) => {
    const rKey = normalizeKey(row.key)
    const unitMatch = row.unit.toLowerCase() === normUnit
    return unitMatch && (normName.includes(rKey) || rKey.includes(normName))
  })
  if (partial) return partial.unitPrice

  return 0
}

/**
 * Apply costs to raw takeoff materials. Returns lines with unitPrice and lineTotal, plus grandTotal.
 */
export function applyCosts(materials) {
  const withCost = materials.map((m) => {
    const unitPrice = lookupUnitPrice(m.name, m.unit)
    const lineTotal = m.quantity * unitPrice
    return {
      ...m,
      unitPrice,
      lineTotal,
    }
  })
  const grandTotal = withCost.reduce((sum, r) => sum + r.lineTotal, 0)
  return { materials: withCost, grandTotal }
}
