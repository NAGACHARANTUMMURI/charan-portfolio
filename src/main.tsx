import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Nav, Social } from './components/ui'
import { Hero, About, Skills, Projects, Experience, Certifications, Education } from './sections/Sections'
import { Contact } from './sections/Contact'
import './styles/index.css'
function App() {
  const [down, setDown] = useState(false)
  useEffect(() => { const f = () => setDown(scrollY > 500); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <MotionConfig reducedMotion="user"><a className="skip" href="#about">Skip to content</a><Nav />
    <main><Hero /><About /><Skills /><Projects /><Experience /><Certifications /><Education /><Contact /></main>
    <footer>Tummuri Naga Charan <Social /></footer>
    {down && <button className="icon top" onClick={() => scrollTo({ top: 0 })} aria-label="Back to top"><ArrowUp size={18} /></button>}</MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App />)
