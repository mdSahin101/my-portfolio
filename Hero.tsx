import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile as p } from '../data'
import { LinkBtn } from './ui'
export default function Hero() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid items-center gap-12 py-20 md:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="mb-3 text-lg text-[var(--accent)]">{p.name}, CSE student</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">{p.headline}</h1>
        <p className="muted my-6 max-w-xl">{p.intro}</p>
        <p className="muted mb-6 flex flex-wrap items-center gap-2 text-sm"><MapPin size={16} />{p.location}<span className="tag">{p.availability}</span></p>
        <div className="flex flex-wrap gap-3">
          <a className="btn primary" href="#projects">View projects</a>
          <LinkBtn href={p.resume}><Download size={16} />Download resume</LinkBtn>
          <LinkBtn href={p.githubUser && `https://github.com/${p.githubUser}`}><Github size={16} />GitHub</LinkBtn>
          <LinkBtn href={p.linkedin}><Linkedin size={16} />LinkedIn</LinkBtn>
          <LinkBtn href={p.email && `mailto:${p.email}`}><Mail size={16} />Email</LinkBtn>
        </div>
      </div>
      {/* Patch grid: a nod to how Vision Transformers split images */}
      <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl">
        {p.photo ? <img src={p.photo} alt={p.name} className="h-full w-full object-cover" /> : <span className="absolute inset-0 grid place-items-center text-6xl font-bold">MSA</span>}
        <div aria-hidden className="absolute inset-0 grid grid-cols-6">
          {Array.from({ length: 36 }, (_, i) => <i key={i} className="border border-[var(--bg)] bg-[var(--accent)]" style={{ opacity: p.photo ? 0.08 : [0.08, 0.16, 0.28][(i * 7) % 3] }} />)}
        </div>
      </div>
    </motion.section>
  )
}
