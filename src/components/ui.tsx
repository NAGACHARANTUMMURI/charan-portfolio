import { ReactNode, useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, Github, Linkedin, Download } from 'lucide-react'
import { me } from '../data/content'
export const has = (f: string) => __FILES__.includes(f)
export const find = (base: string, types: string[]) => types.map(t => `${base}.${t}`).find(has)
export const ext = { target: '_blank', rel: 'noopener noreferrer' }
const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Education', 'Contact']
export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) =>
  <section id={id} aria-labelledby={id + '-h'}><h2 id={id + '-h'}>{title}</h2>{children}</section>
export const Social = () => <span className="flex gap-2">
  <a className="icon" href={me.github} aria-label="GitHub" {...ext}><Github size={18} /></a>
  <a className="icon" href={me.linkedin} aria-label="LinkedIn" {...ext}><Linkedin size={18} /></a></span>
export const Resume = ({ view }: { view?: boolean }) => has('charan_resume.pdf') ? <>
  <a className="btn" href="/charan_resume.pdf" download><Download size={16} />Download resume</a>
  {view && <a className="btn" href="/charan_resume.pdf" {...ext}>View resume</a>}</> : <span className="btn off">Resume coming soon</span>
export function Nav() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  const [light, setLight] = useState(() => { try { return localStorage.getItem('theme') === 'light' } catch { return false } })
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark'; try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch {} }, [light])
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach(s => o.observe(s)); return () => o.disconnect()
  }, [])
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  return <header><a href="#home" className="brand">CHARAN.DEV</a>
    <nav className={open ? 'open' : ''} aria-label="Main">{links.map(l => { const id = l.toLowerCase(); return <a key={l} href={'#' + id} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{l}</a> })}<span className="menu-only"><Resume view /></span></nav>
    <div className="tools"><span className="wide"><Resume /></span><Social />
      <button className="icon" onClick={() => setLight(!light)} aria-label="Toggle light or dark theme">{light ? <Moon size={18} /> : <Sun size={18} />}</button>
      <button className="icon burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button></div></header>
}
