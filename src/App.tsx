import { useState, type FormEvent } from 'react'
import { BookOpen, Code2, Database, Globe, Wrench } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import * as d from './data'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { GitHubSection, Projects } from './components/Work'
import { LinkBtn, Section, Tags } from './components/ui'
const icons = [Code2, Globe, Database, Wrench]
const Groups = ({ data, empty }: { data: Record<string, string[]>; empty: string }) => (
  <div className="grid gap-4 md:grid-cols-3">{Object.entries(data).map(([k, v]) => (
    <div className="card" key={k}><h3 className="mb-2 font-bold">{k}</h3>
      {v.length ? <ul className="space-y-1">{v.map(x => <li key={x}>{x}</li>)}</ul> : <p className="muted text-sm">{empty}</p>}</div>
  ))}</div>
)
function Contact() {
  const [note, setNote] = useState('')
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!d.profile.email) return setNote('Email is not set up yet. Please use another contact link.')
    const f = new FormData(e.currentTarget)
    location.href = `mailto:${d.profile.email}?subject=${encodeURIComponent(`Portfolio message from ${f.get('name')}`)}&body=${encodeURIComponent(`${f.get('message')}\n\nReply to: ${f.get('email')}`)}`
    setNote('Your email app should open with the message ready to send.')
  }
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col items-start gap-3"><p className="muted">Open to conversations about engineering, research and graduate study. Based in {d.profile.location}.</p>
          <LinkBtn href={d.profile.email && `mailto:${d.profile.email}`}>Email</LinkBtn><LinkBtn href={d.profile.linkedin}>LinkedIn</LinkBtn><LinkBtn href={d.profile.githubUser && `https://github.com/${d.profile.githubUser}`}>GitHub</LinkBtn><LinkBtn href={d.profile.facebook}>Facebook</LinkBtn></div>
        <form onSubmit={send} className="space-y-3">
          <input className="field" name="name" aria-label="Name" placeholder="Name" required />
          <input className="field" name="email" type="email" aria-label="Email" placeholder="Email" required />
          <textarea className="field" name="message" aria-label="Message" placeholder="Message" rows={4} required />
          <button className="btn primary">Open email draft</button><p role="status" className="muted text-sm">{note}</p>
        </form>
      </div>
    </Section>
  )
}
export default function App() {
  const r = d.research
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" /><Nav />
      <main className="mx-auto max-w-5xl px-5">
        <Hero />
        <Section id="about" title="About me"><div className="grid gap-8 md:grid-cols-[2fr_1fr]"><div className="muted space-y-4">{d.about.map(t => <p key={t}>{t}</p>)}</div>
          <div className="card self-start"><h3 className="mb-3 font-bold">Strengths and interests</h3><Tags items={['Focused', 'Hardworking', 'AI/ML', 'Microprocessors']} /></div></div></Section>
        <Section id="skills" title="Technical skills"><div className="grid gap-4 md:grid-cols-2">{Object.entries(d.skills).map(([k, v], i) => { const Icon = icons[i] ?? BookOpen; return (
          <div className="card" key={k}><h3 className="mb-4 flex items-center gap-3 font-bold"><Icon className="text-[var(--accent)]" />{k}</h3><Tags items={v} /></div>) })}</div></Section>
        <Projects />
        <Section id="research" title="Research and publications">
          <div className="card mb-4"><span className="tag text-[var(--accent)]">In Progress</span><h3 className="my-3 text-xl font-bold">{r.ongoing}</h3><p className="muted mb-2">Research interests</p><Tags items={d.interests} /></div>
          <Groups data={{ 'Research projects': r.projects, Publications: r.publications, 'Academic papers': r.papers }} empty="Research contributions and publications will be listed here as they become available." />
        </Section>
        <Section id="education" title="Education">
          <div className="border-l-2 border-[var(--accent)] pl-6"><h3 className="text-xl font-bold">BRAC University</h3><p>Bachelor of Science in Computer Science and Engineering</p>
            <p className="muted mb-5">Dhaka, Bangladesh. Undergraduate student.<br />{d.profile.cgpa && <>CGPA: {d.profile.cgpa}<br /></>}Started: 2024. Expected graduation: {d.profile.graduation}</p>
            <h4 className="mb-2 font-bold">Relevant coursework areas</h4><Tags items={d.courses.map(c => d.completed.includes(c) ? `${c} (completed)` : c)} /></div>
        {d.schooling.map(s => <div key={s.name} className="mt-6 border-l-2 border-[var(--line)] pl-6"><h3 className="font-bold">{s.name}</h3><p className="muted">{s.info}</p></div>)}
        </Section>
        <Section id="experience" title="Experience">
          {Object.values(d.experience).every(v => !v.length) ? <p className="muted">Currently building practical experience through academic projects, research, and independent development.</p>
            : <Groups data={Object.fromEntries(Object.entries(d.experience).filter(([, v]) => v.length))} empty="" />}
        </Section>
        <Section id="achievements" title="Achievements and certifications"><Groups data={d.achievements} empty="To be added." /></Section>
        <GitHubSection />
        <Contact />
      </main>
      <footer className="muted border-t border-[var(--line)] py-8 text-center text-sm">© {new Date().getFullYear()} {d.profile.name}</footer>
    </MotionConfig>
  )
}
