import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, GraduationCap, Mic, Code2 } from 'lucide-react'
import { featuredRepos, profile, projects, type Project } from '../data'
import { LinkBtn, Section, Tags } from './ui'
const art: Record<string, [typeof Mic, string]> = { speakAI: [Mic, '#6d5dfc'], BracUMatHUB: [GraduationCap, '#0f9f8f'], SeismoSafe: [Activity, '#d9683c'] }
function Card({ p }: { p: Project }) {
  const [open, setOpen] = useState(false)
  const [Icon, color] = art[p.name] ?? [Code2, '#4a64c8']
  return (
    <article className="card flex flex-col gap-4 hover:border-[var(--accent)]">
      {p.image ? <img src={p.image} alt="" loading="lazy" className="aspect-video rounded-lg object-cover" />
        : <div aria-hidden className="grid aspect-video place-items-center rounded-lg text-white" style={{ background: `linear-gradient(135deg, ${color}, #172135)` }}><Icon size={56} strokeWidth={1.5} /></div>}
      <h3 className="text-xl font-bold">{p.name}</h3>
      <p className="muted">{p.summary}</p>
      <Tags items={p.tech} />
      <div className="mt-auto flex flex-wrap gap-2 text-sm">
        <LinkBtn href={p.github}>Code</LinkBtn><LinkBtn href={p.demo}>Live demo</LinkBtn>
        {p.details && <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide details' : 'Project details'}</button>}
      </div>
      <AnimatePresence>{open && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="muted overflow-hidden">{p.details}</motion.p>}</AnimatePresence>
    </article>
  )
}
export const Projects = () => (
  <Section id="projects" title="Featured projects"><div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map(p => <Card key={p.name} p={p} />)}</div></Section>
)
type Repo = { name: string; html_url: string; description: string | null }
export function GitHubSection() {
  const user = profile.githubUser
  const [repos, setRepos] = useState<Repo[]>([])
  const [chart, setChart] = useState(true)
  useEffect(() => {
    if (!user) return
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((all: Repo[]) => setRepos((featuredRepos.length ? all.filter(r => featuredRepos.includes(r.name)) : all).slice(0, 6)))
      .catch(() => setRepos([]))
  }, [user])
  return (
    <Section id="github" title="GitHub activity">
      <LinkBtn href={user && `https://github.com/${user}`}>GitHub profile</LinkBtn>
      {user && chart && <div className="card mt-5 overflow-x-auto"><img className="min-w-[600px]" src={`https://ghchart.rshah.org/${user}`} alt="GitHub contribution graph" onError={() => setChart(false)} /></div>}
      {repos.length ? <div className="mt-5 grid gap-4 md:grid-cols-3">{repos.map(r => <a className="card" key={r.name} href={r.html_url}><b>{r.name}</b><p className="muted text-sm">{r.description}</p></a>)}</div>
        : <p className="muted mt-5">Repositories will appear here. You can also explore the projects above.</p>}
    </Section>
  )
}
