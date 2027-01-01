import type { ReactNode } from 'react'
export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="border-t border-[var(--line)] py-20">
    <h2 className="mb-8 text-3xl font-bold tracking-tight">{title}</h2>
    {children}
  </section>
)
export const LinkBtn = ({ href, children, primary }: { href?: string; children: ReactNode; primary?: boolean }) =>
  href ? (
    <a className={`btn ${primary ? 'primary' : ''}`} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a>
  ) : (
    <span className="btn muted !cursor-default border-dashed" title="Add this link in src/data.ts">{children} (soon)</span>
  )
export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">{items.map(t => <li className="tag" key={t}>{t}</li>)}</ul>
)
