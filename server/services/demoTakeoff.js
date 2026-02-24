/**
 * Demo takeoff – returns sample materials so the app works without an API key.
 * Used when OPENAI_API_KEY is not set or USE_DEMO_TAKEOFF=true.
 */
import { applyCosts } from './costLookup.js'

const DEMO_MATERIALS = [
  { name: '2x4 lumber', quantity: 320, unit: 'lf' },
  { name: 'Plywood 4x8', quantity: 12, unit: 'sheet' },
  { name: 'Drywall 1/2 in', quantity: 24, unit: 'sheet' },
  { name: 'Insulation batt', quantity: 384, unit: 'sf' },
]

/**
 * Returns a takeoff result using demo materials (no AI call).
 */
export function getDemoTakeoff() {
  return applyCosts(DEMO_MATERIALS)
}
