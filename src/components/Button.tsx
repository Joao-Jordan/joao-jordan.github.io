type Props = {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  onClick?: () => void
}

export default function Button({ children, variant = 'primary', href, onClick }: Props) {
  const base = 'inline-flex items-center justify-center px-4 py-2 rounded-lg transition-colors'
  const styles =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary/90'
      : variant === 'secondary'
      ? 'bg-secondary text-black hover:bg-secondary/90'
      : 'bg-white/10 text-white hover:bg-white/20'

  if (href) {
    return (
      <a href={href} className={`${base} ${styles}`}>{children}</a>
    )
  }
  return (
    <button className={`${base} ${styles}`} onClick={onClick}>{children}</button>
  )
}

