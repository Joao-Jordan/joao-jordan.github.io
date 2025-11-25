import Navbar from './components/Navbar'
import Section from './components/Section'
import ProjectCard from './components/ProjectCard'
import Tag from './components/Tag'
import Card from './components/Card'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { initReveal } from './lib/animate'
import { IconGitHub, IconLinkedIn, IconMail } from './components/Icons'

export default function App() {
  const { t, i18n } = useTranslation()
  const skills = t('skills', { returnObjects: true }) as any
  const projects = t('projects.items', { returnObjects: true }) as any[]
  const experience = t('experience.items', { returnObjects: true }) as any[]
  const education = t('education.items', { returnObjects: true }) as any[]
  const interests = t('interests.items', { returnObjects: true }) as string[]
  const highlights = t('about.highlights', { returnObjects: true }) as string[]

  useEffect(() => {
    initReveal()
  }, [i18n.language])

  const emojiFor = (h: string) => {
    const s = h.toLowerCase()
    if (s.includes('tempo')) return '⏱️'
    if (s.includes('custo')) return '💸'
    if (s.includes('autom')) return '⚙️'
    if (s.includes('ticket')) return '🎫'
    if (s.includes('satisf')) return '😊'
    return '✅'
  }

  const nameStr = (p: any) => (typeof p === 'object' && typeof p.name === 'string') ? p.name.toLowerCase() : ''
  const isMovementOne = (p: any) => nameStr(p).includes('movement one')
  const isPanel = (p: any) => isMovementOne(p) && ((p.type === 'Web') || (Array.isArray(p.images) && p.images.some((s: string) => s.includes('movement_one_panel'))))
  const isMovementOneMobile = (p: any) => isMovementOne(p) && !isPanel(p)
  const orderedProjects = Array.isArray(projects)
    ? [
        ...projects.filter(isMovementOneMobile),
        ...projects.filter(isPanel),
        ...projects.filter((p: any) => !isMovementOne(p))
      ]
    : []

  return (
    <div>
      <Navbar />
      <section className="aurora mx-auto max-w-6xl px-4 py-16">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 md:self-center flex flex-col items-center md:items-center gap-6">
            <div className="relative overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur w-48 h-48 md:w-64 md:h-64">
              <img src="/perfil-profissional.png" alt="Foto de perfil" className="w-full h-full object-cover" />
            </div>
            <div className="w-full text-center">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t('hero.title')}</h1>
              <p className="text-white/80 mt-2">{t('hero.subtitle')}</p>
              <div id="interests" className="mt-3 flex flex-wrap gap-3 justify-center reveal" data-reveal>
                {interests.map((it) => (
                  <Tag key={it} color="secondary">{it}</Tag>
                ))}
              </div>
              <div className="mt-4 flex gap-3 justify-center">
                <a href="https://github.com/joao-jordan" target="_blank" rel="noopener" className="card p-2 inline-flex items-center justify-center"><IconGitHub width={20} height={20} /></a>
                <a href="https://www.linkedin.com/in/joaojordan/" target="_blank" rel="noopener" className="card p-2 inline-flex items-center justify-center"><IconLinkedIn width={20} height={20} /></a>
                <a href="mailto:dev.joao.jordan@gmail.com" className="card p-2 inline-flex items-center justify-center"><IconMail width={20} height={20} /></a>
              </div>
            </div>
          </div>
          <div className="md:col-span-8">
            <Section id="about" title={t('about.title')}>
              <p className="text-white/80 reveal" data-reveal>{t('about.summary')}</p>
              <div className="grid gap-2 reveal" data-reveal>
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-3xl leading-none" aria-hidden>{emojiFor(h)}</span>
                    <span className="text-white/80">{h}</span>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </section>

      

      

      <Section id="education" title={t('education.title')}>
        <div className="grid gap-3 reveal" data-reveal>
          {education.length === 0 && <span className="text-white/60">Adicionar formação</span>}
          {education.map((e: any, i: number) => (
            <Card key={i}>
              {typeof e === 'string' ? (
                <div className="text-white/80">{e}</div>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="font-medium">{e.course}</span>
                    <span className="text-white/60">{e.period}</span>
                  </div>
                  <div className="text-white/80">{e.institution}</div>
                </>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="skills" title={t('skills.title')}>
        <div className="grid md:grid-cols-2 gap-6 reveal" data-reveal>
          <Card>
            <h3 className="font-medium">Linguagens</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.languages.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium">Frameworks</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.frameworks.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium">Ferramentas</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.tools.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium">Bancos de dados</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.databases.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium">Cloud</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.cloud.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-medium">Práticas</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.practices.map((s: string) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section id="experience" title={t('experience.title')}>
        <div className="grid gap-3 reveal" data-reveal>
          {experience.length === 0 && <span className="text-white/60">Adicionar experiência</span>}
          {experience.map((e: any, i: number) => (
            <Card key={i}>
              {typeof e === 'string' ? (
                <div className="text-white/80">{e}</div>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="font-medium">{e.company}</span>
                    <span className="text-white/60">{e.period}</span>
                  </div>
                  <div className="text-white/80">{e.role}</div>
                  {e.description && <div className="mt-2 text-white/70">{e.description}</div>}
                </>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="projects" title={t('projects.title')}>
        <div className="grid-asym reveal items-stretch" data-reveal>
          {orderedProjects.length === 0 && <span className="text-white/60">Adicionar projetos</span>}
          {orderedProjects.map((p: any, i: number) => {
            const spanClass = i === 0 ? 'span-5' : i === 1 ? 'span-7' : 'span-6'
            return (
              <div key={i} className={`${spanClass} h-full`}>
                {typeof p === 'string' ? (
                  <Card className="h-full">
                    <div className="text-white/80">{p}</div>
                  </Card>
                ) : (
                  <ProjectCard name={p.name} description={p.description} tech={p.tech || []} links={p.links} type={p.type} images={p.images || []} />
                )}
              </div>
            )
          })}
        </div>
      </Section>

      
    </div>
  )
}
