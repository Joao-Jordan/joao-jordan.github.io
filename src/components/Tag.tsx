type Props = { children: React.ReactNode; color?: 'primary' | 'secondary' | 'neutral' }
export default function Tag({ children, color = 'primary' }: Props) {
  const styles =
    color === 'primary'
      ? 'bg-primary/20 text-primary'
      : color === 'secondary'
      ? 'bg-secondary/20 text-secondary'
      : 'bg-white/10 text-white/80'
  return <span className={`px-3 py-1 rounded-full text-sm ${styles}`}>{children}</span>
}

