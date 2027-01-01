import { useState } from 'react'
import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, Download, Facebook, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile as p } from '../data'
import { LinkBtn } from './ui'
const highlights = [['9th', 'semester, BSc in CSE'], ['4+', 'years of tutoring'], ['3', 'featured projects'], ['2028', 'expected graduation']]
export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)
  return (
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="py-16 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="order-2 md:order-1">
          <p className="mb-3 text-lg text-[var(--accent)]">{p.name}, CSE student and aspiring AI/ML Engineer</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">{p.headline}</h1>
          <p className="muted my-6 max-w-xl">{p.intro}</p>
          <p className="muted mb-7 flex items-center gap-2 text-sm"><MapPin size={16} />{p.location}</p>
          <div className="flex flex-wrap gap-3">
            <a className="btn primary" href="#projects">View projects</a>
            <LinkBtn href={p.resume}><Download size={16} />Download resume</LinkBtn>
            <LinkBtn href={`https://github.com/${p.githubUser}`}><Github size={16} />GitHub</LinkBtn>
            <LinkBtn href={p.linkedin}><Linkedin size={16} />LinkedIn</LinkBtn>
            <LinkBtn href={`mailto:${p.email}`}><Mail size={16} />Email</LinkBtn>
            <LinkBtn href={p.facebook}><Facebook size={16} />Facebook</LinkBtn>
          </div>
        </div>
        <div className="relative order-1 mx-auto w-64 md:order-2 md:w-80">
          <div className="ring aspect-square">
            <div className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-[var(--card)]">
              {p.photo && !noPhoto ? <img src={p.photo} alt={p.name} onError={() => setNoPhoto(true)} className="h-full w-full object-cover" /> : <span className="text-6xl font-bold">MSA</span>}
            </div>
          </div>
          <span className="card absolute -left-4 top-6 flex items-center gap-2 !p-3 text-sm"><BrainCircuit size={18} />AI/ML</span>
          <span className="card absolute -right-4 bottom-8 flex items-center gap-2 !p-3 text-sm"><Cpu size={18} />Microprocessors</span>
        </div>
      </div>
      <dl className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
        {highlights.map(([n, t]) => <div className="card flex flex-col-reverse" key={t}><dt className="muted text-sm">{t}</dt><dd className="text-3xl font-bold text-[var(--accent)]">{n}</dd></div>)}
      </dl>
    </motion.section>
  )
}
