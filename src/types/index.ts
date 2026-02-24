/** Single material line from takeoff (AI output) */
export interface MaterialLine {
  name: string
  quantity: number
  unit: string
  category?: string
  notes?: string
}

/** Material line with cost applied (API response) */
export interface MaterialLineWithCost extends MaterialLine {
  unitPrice: number
  lineTotal: number
}

/** Result of plan takeoff from API */
export interface TakeoffResult {
  materials: MaterialLineWithCost[]
  grandTotal: number
  /** Optional metadata (e.g. plan name, page count) */
  meta?: {
    planName?: string
    pageCount?: number
  }
}

/** Raw takeoff from AI before cost lookup */
export interface TakeoffRaw {
  materials: MaterialLine[]
}

export type UploadState = 'idle' | 'uploading' | 'processing' | 'success' | 'error'
