import { OWNER, WEB3FORMS_KEY } from './site-config'

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

/**
 * Sends a contact/inquiry form to Web3Forms (preferred) or formsubmit.co fallback.
 * Throws on failure so callers can show an error state + mailto fallback.
 */
export async function submitContactForm(fields: {
  name: string
  email: string
  subject: string
  message: string
}): Promise<void> {
  const { name, email, subject, message } = fields
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 8000)

  try {
    let res: Response

    if (WEB3FORMS_KEY) {
      const payload = new FormData()
      payload.append('access_key', WEB3FORMS_KEY)
      payload.append('name', name)
      payload.append('email', email)
      payload.append('subject', `[Portfolio] ${subject}`)
      payload.append('message', message)
      payload.append('from_name', `${name} (Portfolio)`)
      payload.append('replyto', email)

      res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
        signal: controller.signal,
      })
    } else {
      const endpoint =
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
        `https://formsubmit.co/ajax/${OWNER.email}`
      const payload = new FormData()
      payload.append('name', name)
      payload.append('email', email)
      payload.append('subject', subject)
      payload.append('message', message)
      payload.append('_subject', `[Portfolio] ${subject}`)
      payload.append('_replyto', email)
      payload.append('_template', 'table')

      res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
        signal: controller.signal,
      })
    }

    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.success === false || data.success === 'false') {
      throw new Error(typeof data.message === 'string' ? data.message : 'Mail service unavailable')
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
