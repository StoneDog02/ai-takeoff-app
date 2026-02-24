import path from 'path'
import fs from 'fs/promises'
import multer from 'multer'
import { pdfToImages, imageBufferToBase64 } from '../services/pdfToImages.js'
import { runTakeoffOnImages } from '../services/aiTakeoff.js'
import { applyCosts } from '../services/costLookup.js'
import { getDemoTakeoff } from '../services/demoTakeoff.js'

const DEMO_MODE =
  process.env.USE_DEMO_TAKEOFF === 'true' || !process.env.OPENAI_API_KEY

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/webp',
    ]
    if (allowed.includes(file.mimetype)) return cb(null, true)
    cb(new Error('Invalid file type. Use PDF or image.'))
  },
}).single('plan')

export async function handleUploadPlan(req, res) {
  try {
    await new Promise((resolve, reject) => {
      upload(req, res, (err) => (err ? reject(err) : resolve()))
    })
  } catch (e) {
    return res.status(400).json({ message: e.message || 'Upload failed' })
  }

  const file = req.file
  if (!file) {
    return res.status(400).json({ message: 'No file uploaded' })
  }

  let images
  const isPdf = file.mimetype === 'application/pdf'

  try {
    if (isPdf) {
      const tmpPath = path.join(process.cwd(), `tmp-${Date.now()}.pdf`)
      await fs.writeFile(tmpPath, file.buffer)
      try {
        images = await pdfToImages(tmpPath)
      } finally {
        await fs.unlink(tmpPath).catch(() => {})
      }
    } else {
      images = await imageBufferToBase64(file.buffer, file.mimetype)
    }
  } catch (e) {
    return res.status(500).json({
      message: 'Failed to process file: ' + (e.message || 'unknown error'),
    })
  }

  if (!images?.length) {
    return res.status(400).json({ message: 'No pages or image content found' })
  }

  try {
    let materials, grandTotal
    if (DEMO_MODE) {
      const demo = getDemoTakeoff()
      materials = demo.materials
      grandTotal = demo.grandTotal
    } else {
      const raw = await runTakeoffOnImages(images)
      const applied = applyCosts(raw.materials)
      materials = applied.materials
      grandTotal = applied.grandTotal
    }
    return res.json({
      materials,
      grandTotal,
      meta: {
        planName: file.originalname,
        pageCount: images.length,
        demo: DEMO_MODE,
      },
    })
  } catch (e) {
    return res.status(500).json({
      message: 'AI takeoff failed: ' + (e.message || 'unknown error'),
    })
  }
}
