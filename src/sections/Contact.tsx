import { FormEvent, useRef, useState } from 'react'
import { me } from '../data/content'
import { Section, Social, ext } from '../components/ui'
const fields = [['name', 'Full name'], ['email', 'Email address'], ['subject', 'Subject'], ['message', 'Message']]
export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({}), [note, setNote] = useState(''), [busy, setBusy] = useState(false)
  const opened = useRef(Date.now()), sent = useRef(0)
  async function send(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault(); const form = ev.currentTarget, data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const bad: Record<string, string> = {}
    fields.forEach(([k, l]) => { if (!data[k]?.trim()) bad[k] = `Enter your ${l.toLowerCase()}.` })
    if (!bad.email && !/^\S+@\S+\.\S+$/.test(data.email)) bad.email = 'Enter a valid email, like name@example.com.'
    if (!bad.message && data.message.trim().length < 10) bad.message = 'Write at least 10 characters.'
    setErrors(bad); setNote(''); if (Object.keys(bad).length) return form.querySelector<HTMLElement>(`[name=${Object.keys(bad)[0]}]`)?.focus()
    if (Date.now() - opened.current < 3000) return setNote('That was quick. Wait a moment, then send again.')
    if (Date.now() - sent.current < 30000) return setNote('Wait 30 seconds before sending another message.')
    const key = import.meta.env.VITE_WEB3FORMS_KEY
    if (!key) return setNote(`The form is not connected yet. Please email ${me.email}.`)
    setBusy(true)
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, access_key: key }) })
      if (!(await r.json()).success) throw 0
      sent.current = Date.now(); form.reset(); setNote('Message sent.')
    } catch { setNote(`Message not sent. Try again or email ${me.email}.`) } finally { setBusy(false) }
  }
  return <Section id="contact" title="Contact"><div className="two">
    <div><p><a href={`mailto:${me.email}`}>{me.email}</a></p><p><a href="tel:+916304478498">{me.phone}</a></p>
      <p><a href={me.github} {...ext}>GitHub</a></p><p><a href={me.linkedin} {...ext}>LinkedIn</a></p><Social /></div>
    <form onSubmit={send} noValidate>{fields.map(([k, l]) => <label key={k}>{l}
      {k === 'message' ? <textarea name={k} maxLength={3000} rows={5} aria-invalid={!!errors[k]} /> : <input name={k} maxLength={150} type={k === 'email' ? 'email' : 'text'} aria-invalid={!!errors[k]} />}
      {errors[k] && <em role="alert">{errors[k]}</em>}</label>)}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
      <button className="btn main" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button><p role="status">{note}</p></form></div></Section>
}
