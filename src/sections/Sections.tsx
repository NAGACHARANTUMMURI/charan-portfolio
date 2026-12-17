import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { me, skills, projects, experience, certificates, education, verify, codecIssued } from '../data/content'
import { Section, Social, Resume, find, ext } from '../components/ui'
const photo = find('profile', ['jpg', 'jpeg', 'png', 'webp'])
export const Hero = () => <section id="home" className="hero">
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <p>Hello, I'm</p><h1>{me.name}</h1><p className="role">Aspiring Full-Stack Developer and CSE Undergraduate</p>
    <p>I'm a Computer Science and Engineering undergraduate passionate about building responsive web applications, developing scalable backend systems, and solving real-world problems through technology. I enjoy learning new technologies and transforming ideas into practical software solutions.</p>
    <div className="row"><a className="btn main" href="#projects">Explore my projects</a><Resume view /><a className="btn" href="#contact">Contact me</a><Social /></div>
  </motion.div>
  <figure className="photo">{photo ? <img src={'/' + photo} alt={me.name} width="320" height="400" /> : <span role="img" aria-label="Profile photo not added yet"><b>NC</b>Photo coming soon</span>}
    <figcaption>Computer Science and Engineering, Lovely Professional University</figcaption></figure>
  <a href="#about" className="scroll" aria-label="Scroll to About"><ChevronDown /></a></section>
export const About = () => <Section id="about" title="About me">
  <p className="lead">I study Computer Science and Engineering at Lovely Professional University and like working on both sides of a web application: the interface people use, and the APIs and databases behind it.</p>
  <p className="lead">My projects cover a digital wallet, an applicant tracking system, a blood bank platform and a login module with one-time passwords. Alongside them I keep working on data structures, algorithms and problem-solving.</p></Section>
export const Skills = () => <Section id="skills" title="Technical skills"><div className="grid">
  {skills.map(([g, l]) => <div className="card" key={g}><h3>{g}</h3><ul className="tags">{l.map(s => <li key={s}>{s}</li>)}</ul></div>)}</div></Section>
type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; fork: boolean; pushed_at: string }
type User = { avatar_url: string; login: string; name: string | null; bio: string | null; public_repos: number }
const api = (path: string) => fetch('https://api.github.com/users/NAGACHARANTUMMURI' + path).then(r => r.ok ? r.json() : Promise.reject())
function Repos() {
  const [data, setData] = useState<[User, Repo[]]>(), [failed, setFailed] = useState(false)
  useEffect(() => { Promise.all([api(''), api('/repos?sort=pushed&per_page=30')]).then(([u, r]) => setData([u, (r as Repo[]).filter(x => !x.fork)])).catch(() => setFailed(true)) }, [])
  return <div className="mt-12"><h3>On GitHub now</h3>{failed ? <p>GitHub could not be reached. Open the profile to see repositories.</p> : !data ? <p>Loading repositories…</p> : <>
    <div className="profile"><img src={data[0].avatar_url} alt="" width="56" height="56" /><p><b>{data[0].name || data[0].login}</b><br />{data[0].public_repos} public repositories{data[0].bio && <><br />{data[0].bio}</>}</p></div>
    <ul className="repos">{data[1].map(r => <li className="card" key={r.id}><a href={r.html_url} {...ext}>{r.name}</a><small>{r.description || 'No description on GitHub yet.'}</small>
      <small>{r.language && r.language + ', '}updated {new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</small></li>)}</ul></>}
    <a className="btn" href={me.github} {...ext}>View GitHub profile</a></div>
}
export const Projects = () => <Section id="projects" title="Projects"><div className="grid">
  {projects.map(p => <article className="card" key={p.name}><div className="thumb" aria-hidden><p.icon size={42} /></div><h3>{p.name}</h3><p>{p.text}</p>
    <ul className="list">{p.points.map(x => <li key={x}>{x}</li>)}</ul><ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
    <a className="btn" href={p.url} {...ext} aria-label={p.name + ' on GitHub'}>View code</a>{p.demo && <a className="btn main" href={p.demo} {...ext}>Live demo</a>}</article>)}</div><Repos /></Section>
const status = (x: typeof experience[number]) => Date.now() < +new Date(x.start + 'T00:00') ? 'Upcoming' : Date.now() <= +new Date(x.end + 'T23:59') ? 'Ongoing' : find('certificates/' + x.proof, ['pdf', 'jpg', 'png']) ? 'Completed' : 'Ended'
export const Experience = () => <Section id="experience" title="Career timeline"><ol className="line">
  {[...education].reverse().map(([a, b, c]) => <li key={a}><small>{c.split('. ')[0]}</small><h3>{a}</h3><p>{b}</p></li>)}
  <li><small>June to July 2025</small><h3>Summer training: DSA using C++</h3><p>Six-week programme, Lovely Professional University</p></li>
  {experience.map(x => { const s = status(x); return <li key={x.org}><small>{x.dates}</small><h3>{x.role}, {x.org}</h3><span className={'badge ' + s.toLowerCase()}>{s}</span><p>{x.mode} internship.</p>{x.scope && <p>{x.scope}</p>}{find(`certificates/${x.proof.split('-')[0]}-offer`, ['pdf']) && <a className="btn" href={`/certificates/${x.proof.split('-')[0]}-offer.pdf`} {...ext}>View offer letter</a>}</li> })}</ol></Section>
export function Certifications() {
  const ref = useRef<HTMLDialogElement>(null), [src, setSrc] = useState('')
  const grid = (codec: boolean) => <div className="grid">{certificates.filter(c => c[2].startsWith('codec-') === codec).map(([title, issuer, file]) => {
    const locked = file.startsWith('codec-') && Date.now() < +new Date(codecIssued), thumb = find(`certificates/${file}-thumb`, ['jpg'])
    const path = locked ? undefined : find('certificates/' + file, ['pdf', 'jpg', 'png']), url = '/' + path
    return <div className="card" key={file}><h3>{title}</h3><p>{issuer}</p>{path ? <>{<img src={thumb ? '/' + thumb : url} alt={title + ' preview'} loading="lazy" className="w-full h-36 object-contain" />}
      <div className="row"><button className="btn" onClick={() => { setSrc(url); ref.current?.showModal() }}>Open larger</button><a className="btn" href={url} {...ext}>New tab</a><a className="btn" href={url} download>Download</a></div></> : locked && <small>Dated 4 January 2027. Shown from that date.</small>}{verify[file] && <a className="btn" href={verify[file]} {...ext}>Verify certificate</a>}</div> })}</div>
  return <Section id="certifications" title="Certifications">{grid(false)}<h3 className="mt-10 mb-4">Codec Technologies internship documents</h3>{grid(true)}
    <dialog ref={ref}><form method="dialog"><button className="btn">Close</button></form><iframe src={src || undefined} title="Certificate" /></dialog></Section>
}
export const Education = () => <Section id="education" title="Education"><ol className="line">
  {education.map(([a, b, c]) => <li key={a}><h3>{a}</h3><p>{b}</p><p>{c}</p></li>)}</ol></Section>
