const KEY = 'style'

export function applySavedTheme() {
  if (typeof window === 'undefined') return
  document.body.classList.remove('theme-alt')
  try { localStorage.setItem(KEY, 'default') } catch {}
}

export function toggleTheme() {
  const isAlt = document.body.classList.toggle('theme-alt')
  localStorage.setItem(KEY, isAlt ? 'alt' : 'default')
}
