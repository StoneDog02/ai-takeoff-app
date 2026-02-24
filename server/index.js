import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { handleUploadPlan } from './routes/plans.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: true }))
app.use(express.json())

app.post('/api/plans', handleUploadPlan)

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`)
  if (!process.env.OPENAI_API_KEY) {
    console.log('Demo mode: no OPENAI_API_KEY – uploads return sample takeoff (no AI).')
  } else if (process.env.USE_DEMO_TAKEOFF === 'true') {
    console.log('Demo mode: USE_DEMO_TAKEOFF=true – uploads return sample takeoff (no AI).')
  }
})
