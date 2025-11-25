type Props = { id: string; title: string; children: React.ReactNode }
export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl font-semibold text-secondary mb-6">{title}</h2>
      <div className="grid gap-6">{children}</div>
    </section>
  )
}
