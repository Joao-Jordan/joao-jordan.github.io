export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-8 flex items-center justify-between">
        <span className="text-white/70">© {new Date().getFullYear()} João Vitor Jordan</span>
        <div className="flex gap-4 text-sm">
          <a href="https://github.com/joao-jordan" target="_blank" className="text-primary">GitHub</a>
          <a href="https://www.linkedin.com/in/joaojordan" target="_blank" className="text-primary">LinkedIn</a>
          <a href="mailto:dev.joao.jordan@gmail.com" className="text-primary">Email</a>
        </div>
      </div>
    </footer>
  )
}
