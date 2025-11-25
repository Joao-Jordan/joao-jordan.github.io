type LinkSet = { github?: string; demo?: string; article?: string; website?: string; appStore?: string; playStore?: string }
type Props = { name: string; description: string; tech: string[]; links?: LinkSet; type?: string; images?: string[] }
export default function ProjectCard({ name, description, tech, links, type, images = [] }: Props) {
  const [idx, setIdx] = useState(0)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const rx = ((y / r.height) - 0.5) * -3
    const ry = ((x / r.width) - 0.5) * 3
    el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`
  }
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(600px) translateY(0) rotateX(0) rotateY(0)'
  }
  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="card p-5 transition-transform h-full"
    >
      {images.length > 0 && (
        <div className="mb-4">
          <div className="rounded-lg border border-white/10 bg-black/20 flex items-center justify-center aspect-[16/9] max-h-[360px] w-full">
            <img
              src={images[idx]}
              alt={name}
              className="w-full h-full object-contain"
              loading="lazy"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/vite.svg' }}
            />
          </div>
          {images.length > 1 && (
            <div className="mt-2 flex gap-2">
              {images.slice(0, 6).map((src, i) => (
                <button key={src} className={`overflow-hidden rounded-md border ${i === idx ? 'border-primary' : 'border-white/10'} w-12 h-10`} onClick={() => setIdx(i)}>
                  <img src={src} alt="thumb" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/vite.svg' }} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium">{name}</h3>
        {type && <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/70 text-xs">{type}</span>}
      </div>
      <p className="text-white/80 mt-2">{description}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {tech.map((t) => (
          <span key={t} className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm">{t}</span>
        ))}
      </div>
      <div className="mt-5 flex gap-4">
        {links?.github && <a className="text-primary" href={links.github} target="_blank">GitHub</a>}
        {links?.demo && <a className="text-primary" href={links.demo} target="_blank">Demo</a>}
        {links?.article && <a className="text-primary" href={links.article} target="_blank">Artigo</a>}
        {links?.website && <a className="text-primary" href={links.website} target="_blank">Website</a>}
        {links?.appStore && <a className="text-primary" href={links.appStore} target="_blank">App Store</a>}
        {links?.playStore && <a className="text-primary" href={links.playStore} target="_blank">Google Play</a>}
      </div>
    </div>
  )
}
import { useState } from 'react'
