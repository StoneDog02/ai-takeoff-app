/** Default max file size: 20 MB */
export const DEFAULT_MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024

/** Allowed MIME types for plan upload */
export const ALLOWED_PLAN_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]

export const ALLOWED_PLAN_EXTENSIONS = ['.pdf', '.png', '.jpg', '.jpeg', '.webp']

export interface FileValidationResult {
  valid: boolean
  error?: string
}

/**
 * Validate file for plan upload (type and size).
 */
export function validatePlanFile(
  file: File,
  maxSizeBytes: number = DEFAULT_MAX_FILE_SIZE_BYTES
): FileValidationResult {
  if (!file || !file.name) {
    return { valid: false, error: 'No file selected' }
  }

  const ext = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!ALLOWED_PLAN_EXTENSIONS.includes(ext)) {
    return {
      valid: false,
      error: `Invalid file type. Allowed: ${ALLOWED_PLAN_EXTENSIONS.join(', ')}`,
    }
  }

  if (!ALLOWED_PLAN_MIME_TYPES.includes(file.type) && file.type !== '') {
    return {
      valid: false,
      error: 'File type not allowed. Please upload a PDF or image.',
    }
  }

  if (file.size > maxSizeBytes) {
    const maxMB = Math.round(maxSizeBytes / (1024 * 1024))
    return {
      valid: false,
      error: `File too large. Maximum size is ${maxMB} MB.`,
    }
  }

  return { valid: true }
}
