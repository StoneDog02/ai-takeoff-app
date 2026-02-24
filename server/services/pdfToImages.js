import { pdf } from 'pdf-to-img'
import fs from 'fs/promises'

const SCALE = 2

/** Max PDF pages to process (env MAX_PLAN_PAGES, default 25, max 100). */
function getMaxPages() {
  const n = parseInt(process.env.MAX_PLAN_PAGES, 10)
  if (Number.isNaN(n) || n < 1) return 25
  return Math.min(Math.max(n, 1), 100)
}

/**
 * Convert PDF buffer to array of { base64, mimeType }.
 */
export async function pdfToImages(pdfPath) {
  const maxPages = getMaxPages()
  const images = []
  let page = 0
  for await (const img of await pdf(pdfPath, { scale: SCALE })) {
    if (page >= maxPages) break
    images.push({
      base64: img.toString('base64'),
      mimeType: 'image/png',
    })
    page++
  }
  return images
}

/**
 * If input is already an image buffer, return single image entry.
 */
export async function imageBufferToBase64(buffer, mimeType) {
  const base64 = buffer.toString('base64')
  return [{ base64, mimeType }]
}
