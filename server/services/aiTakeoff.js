import OpenAI from 'openai'
import { SYSTEM_PROMPT, USER_PROMPT_PREFIX } from './takeoffPrompt.js'

function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey || !apiKey.trim()) {
    throw new Error(
      'OPENAI_API_KEY is not set. Use demo mode (remove the key or set USE_DEMO_TAKEOFF=true) or add a key for real AI takeoff.'
    )
  }
  return new OpenAI({ apiKey })
}

/**
 * Run takeoff on one image (base64). Returns { materials }.
 */
export async function runTakeoffOnImage(base64Image, mimeType = 'image/png') {
  const openai = getOpenAI()
  const imageUrl = `data:${mimeType};base64,${base64Image}`

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: `${USER_PROMPT_PREFIX} Use this exact JSON shape: {"materials":[{"name":"...","quantity":0,"unit":"..."}]}`,
          },
          {
            type: 'image_url',
            image_url: { url: imageUrl },
          },
        ],
      },
    ],
    max_tokens: 4096,
    response_format: { type: 'json_object' },
  })

  const content = response.choices?.[0]?.message?.content
  if (!content) throw new Error('No takeoff response from AI')

  const parsed = JSON.parse(content)
  if (!Array.isArray(parsed.materials)) throw new Error('Invalid takeoff format')
  return parsed
}

/**
 * Run takeoff on multiple images and merge materials (simple concatenation; could dedupe later).
 */
export async function runTakeoffOnImages(images) {
  const results = await Promise.all(
    images.map(({ base64, mimeType }) => runTakeoffOnImage(base64, mimeType))
  )
  const materials = results.flatMap((r) => r.materials)
  return { materials }
}
