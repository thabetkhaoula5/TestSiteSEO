export const GA_ID = process.env.NEXT_PUBLIC_GA_ID

// Types pour les événements GA4
export interface GAEvent {
  action: string
  category: string
  label?: string
  value?: number
}

export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_ID) {
    window.gtag('config', GA_ID, {
      page_path: url,
    })
  }
}

export const event = ({ action, category, label, value }: GAEvent) => {
  if (typeof window !== 'undefined' && window.gtag && GA_ID) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}