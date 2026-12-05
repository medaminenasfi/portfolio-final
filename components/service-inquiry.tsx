'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { OWNER } from '@/lib/site-config'
import { useLang } from '@/lib/i18n'
import { submitContactForm, type FormStatus } from '@/lib/contact-submit'

export function ServiceInquiry({ selectedService = '' }: { selectedService?: string }) {
  const { t } = useLang()
  const [service, setService] = useState(selectedService)
  const [formState, setFormState] = useState<FormStatus>('idle')
  const [formError, setFormError] = useState('')
  const [fallbackMailto, setFallbackMailto] = useState(`mailto:${OWNER.email}`)

  // Keep the dropdown in sync when a service card is clicked on the page
  useEffect(() => {
    if (selectedService) setService(selectedService)
  }, [selectedService])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (formState === 'sending') return

    const formEl = e.currentTarget
    const raw = new FormData(formEl)
    const name = String(raw.get('name') || '').trim()
    const email = String(raw.get('email') || '').trim()
    const service = String(raw.get('service') || '').trim()
    const type = String(raw.get('type') || '').trim()
    const message = String(raw.get('message') || '').trim()

    const subject = `${t.services.formTitle}: ${service || '—'}`
    const details = `Name: ${name}\nEmail: ${email}\nService: ${service}\nType: ${type}\n\n${message}`
    setFallbackMailto(
      `mailto:${OWNER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`
    )
    setFormError('')
    setFormState('sending')

    try {
      await submitContactForm({
        name,
        email,
        subject,
        message: `Service: ${service}\nType: ${type}\n\n${message}`,
      })
      formEl.reset()
      setService('')
      setFormState('sent')
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError'
      setFormError(
        isTimeout
          ? 'Request timed out (8s).'
          : err instanceof Error && err.message
            ? err.message
            : t.services.error
      )
      setFormState('error')
    }
  }

  return (
    <div className="service-inquiry reveal" id="service-inquiry">
      <h3>{t.services.formTitle}</h3>
      <p>{t.services.formLead}</p>
      <form className="contact-form" onSubmit={submit}>
        <label>{t.contact.name} <span>*</span><input name="name" autoComplete="name" required placeholder={t.contact.namePlaceholder} /></label>
        <label>{t.contact.email} <span>*</span><input name="email" type="email" autoComplete="email" required placeholder={t.contact.emailPlaceholder} /></label>
        <label>
          {t.services.serviceLabel}
          <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
            <option value="" disabled>{t.services.serviceLabel}…</option>
            {t.services.items.map((s) => (
              <option key={s.title} value={s.title}>{s.title}</option>
            ))}
          </select>
        </label>
        <label>
          {t.services.typeLabel}
          <select name="type" required defaultValue="">
            <option value="" disabled>{t.services.typeLabel}…</option>
            {t.services.typeOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <label className="form-wide">{t.contact.message} <span>*</span><textarea name="message" required rows={4} placeholder={t.contact.messagePlaceholder} /></label>
        <div className="form-wide contact-form-actions">
          <button className="button" type="submit" disabled={formState === 'sending'}>
            {formState === 'sending' ? t.services.sending : t.services.submit} <ArrowUpRight aria-hidden="true" />
          </button>
          {formState === 'sent' && (
            <p className="contact-status contact-status--ok" role="status">
              <Check aria-hidden="true" />
              {t.services.sent} {t.services.sentSuffix}
            </p>
          )}
          {formState === 'error' && (
            <p className="contact-status contact-status--err" role="alert">
              {formError || t.services.error}{' '}
              <a href={fallbackMailto}>{t.contact.openMail}</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
