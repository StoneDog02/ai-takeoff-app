/**
 * Creates a simple sample floor plan PDF for testing the takeoff app.
 * Run: node scripts/create-sample-plan.js
 */
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function main() {
  const doc = await PDFDocument.create()
  const page = doc.addPage([612, 792]) // US Letter
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold)

  const margin = 50
  const w = page.getWidth() - margin * 2
  const h = page.getHeight() - margin * 2 - 60

  // Title
  page.drawText('SAMPLE FLOOR PLAN', {
    x: margin,
    y: page.getHeight() - margin - 24,
    size: 18,
    font: fontBold,
    color: rgb(0.1, 0.1, 0.1),
  })
  page.drawText('Residential – Single story', {
    x: margin,
    y: page.getHeight() - margin - 40,
    size: 10,
    font,
    color: rgb(0.3, 0.3, 0.3),
  })

  // Simple floor plan: outer rectangle (building footprint)
  const thick = 3
  page.drawRectangle({
    x: margin,
    y: margin + 20,
    width: w,
    height: h,
    borderColor: rgb(0.2, 0.2, 0.2),
    borderWidth: thick,
  })

  // Interior walls (rooms)
  const line = 1.5
  page.drawLine({
    start: { x: margin + w * 0.4, y: margin + 20 },
    end: { x: margin + w * 0.4, y: margin + 20 + h },
    thickness: line,
    color: rgb(0.25, 0.25, 0.25),
  })
  page.drawLine({
    start: { x: margin, y: margin + 20 + h * 0.5 },
    end: { x: margin + w, y: margin + 20 + h * 0.5 },
    thickness: line,
    color: rgb(0.25, 0.25, 0.25),
  })

  // Room labels
  const label = (text, x, y) => {
    page.drawText(text, {
      x: margin + x,
      y: page.getHeight() - margin - 60 - y,
      size: 11,
      font: fontBold,
      color: rgb(0.15, 0.47, 0.44),
    })
  }
  label('LIVING ROOM', w * 0.05, 30)
  label('KITCHEN', w * 0.45, 30)
  label('BEDROOM 1', w * 0.05, h * 0.5 + 20)
  label('BEDROOM 2', w * 0.45, h * 0.5 + 20)

  page.drawText('24\' x 16\'', {
    x: margin + w * 0.15,
    y: page.getHeight() - margin - 55,
    size: 9,
    font,
    color: rgb(0.4, 0.4, 0.4),
  })
  page.drawText('2x4 lumber, drywall, plywood subfloor', {
    x: margin,
    y: margin + 5,
    size: 8,
    font,
    color: rgb(0.45, 0.45, 0.45),
  })

  const outDir = path.join(__dirname, '..', 'public')
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, 'sample-plan.pdf')
  const pdfBytes = await doc.save()
  fs.writeFileSync(outPath, pdfBytes)
  console.log('Created:', outPath)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
