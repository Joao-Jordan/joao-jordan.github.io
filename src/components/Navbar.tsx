import { useTranslation } from 'react-i18next'
import { trackEvent } from '../lib/firebase'
import { useEffect, useRef, useState } from 'react'
import { useScrollSpy } from '../lib/scrollspy'
import { IconMenu, IconClose, IconUser, IconSparkles, IconCap, IconBolt, IconBriefcase, IconFolder, IconGitHub, IconLinkedIn } from './Icons'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ids = ['about','interests','education','skills','experience','projects']
  const active = useScrollSpy(ids, 100)
  const listRef = useRef<HTMLDivElement | null>(null)
  const linkRefs = useRef<{ [k: string]: HTMLAnchorElement | null }>({})
  const [bar, setBar] = useState<{ left: number; width: number }>({ left: 0, width: 0 })
  const switchLang = (lang: 'pt' | 'en') => {
    i18n.changeLanguage(lang)
    if (typeof window !== 'undefined') localStorage.setItem('lang', lang)
    trackEvent('select_language', { language: lang })
  }
  const current = i18n.language.startsWith('en') ? 'en' : 'pt'

  useEffect(() => {
    const container = listRef.current
    const el = linkRefs.current[active]
    if (!container || !el) return
    const c = container.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    setBar({ left: r.left - c.left, width: r.width })
  }, [active])
  useEffect(() => {
    const onResize = () => {
      const container = listRef.current
      const el = linkRefs.current[active]
      if (!container || !el) return
      const c = container.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      setBar({ left: r.left - c.left, width: r.width })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active])
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-bg/70">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="inline-flex items-center">
          <img src="/JJ.png" alt="João Jordan" className="h-7 w-auto md:h-8" />
        </a>
        <div ref={listRef} className="hidden md:flex items-center gap-6 text-sm relative">
          {ids.map((id) => (
            <a
              key={id}
              ref={(el) => { linkRefs.current[id] = el }}
              href={`#${id}`}
              className={`hover:text-secondary ${active===id ? 'text-primary' : ''}`}
            >
              {t(`nav.${id==='about'?'about':id}`)}
            </a>
          ))}
          <span className="absolute bottom-0 h-0.5 bg-primary transition-all duration-300" style={{ left: bar.left, width: bar.width }} />
          <div className="flex items-center gap-4">
            <a href="https://github.com/joao-jordan" target="_blank" rel="noopener" className="text-white/70 hover:text-primary transition-transform hover:-translate-y-0.5"><IconGitHub width={18} height={18} /></a>
            <a href="https://www.linkedin.com/in/joaojordan" target="_blank" rel="noopener" className="text-white/70 hover:text-primary transition-transform hover:-translate-y-0.5"><IconLinkedIn width={18} height={18} /></a>
            <button
              className={`px-2 py-1 rounded ${current === 'pt' ? 'bg-primary text-white' : 'bg-white/10'}`}
              onClick={() => switchLang('pt')}
            >PT</button>
            <button
              className={`px-2 py-1 rounded ${current === 'en' ? 'bg-primary text-white' : 'bg-white/10'}`}
              onClick={() => switchLang('en')}
            >EN</button>
          </div>
        </div>
        <button aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden p-2 rounded bg-white/10">
          {open ? <IconClose width={20} height={20} /> : <IconMenu width={20} height={20} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-bg/95 backdrop-blur border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-3 grid gap-3">
            <a href="#about" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='about'?'text-primary':''}`}><IconUser width={18} height={18}/> {t('nav.about')}</a>
            <a href="#interests" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='interests'?'text-primary':''}`}><IconSparkles width={18} height={18}/> {t('nav.interests')}</a>
            <a href="#education" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='education'?'text-primary':''}`}><IconCap width={18} height={18}/> {t('nav.education')}</a>
            <a href="#skills" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='skills'?'text-primary':''}`}><IconBolt width={18} height={18}/> {t('nav.skills')}</a>
            <a href="#experience" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='experience'?'text-primary':''}`}><IconBriefcase width={18} height={18}/> {t('nav.experience')}</a>
            <a href="#projects" onClick={()=>setOpen(false)} className={`flex items-center gap-2 ${active==='projects'?'text-primary':''}`}><IconFolder width={18} height={18}/> {t('nav.projects')}</a>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com/" target="_blank" rel="noopener" className="text-white/70 hover:text-primary transition-transform hover:-translate-y-0.5"><IconGitHub width={18} height={18} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener" className="text-white/70 hover:text-primary transition-transform hover:-translate-y-0.5"><IconLinkedIn width={18} height={18} /></a>
              <button className={`px-2 py-1 rounded ${current === 'pt' ? 'bg-primary text-white' : 'bg-white/10'}`} onClick={() => switchLang('pt')}>PT</button>
              <button className={`px-2 py-1 rounded ${current === 'en' ? 'bg-primary text-white' : 'bg-white/10'}`} onClick={() => switchLang('en')}>EN</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
