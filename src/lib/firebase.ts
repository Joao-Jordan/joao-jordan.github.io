import { initializeApp } from 'firebase/app'
import { getAnalytics, logEvent, isSupported } from 'firebase/analytics'
import { firebaseConfig } from '../config/firebase'

let analyticsReady = false

export async function initAnalytics() {
  const hasId = !!firebaseConfig.measurementId
  if (!import.meta.env.PROD || !hasId) return
  const app = initializeApp(firebaseConfig)
  const ok = await isSupported()
  if (!ok) return
  const analytics = getAnalytics(app)
  analyticsReady = true
  logEvent(analytics, 'page_view')
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (!analyticsReady) return
  const app = initializeApp(firebaseConfig)
  const analytics = getAnalytics(app)
  logEvent(analytics, name, params)
}

