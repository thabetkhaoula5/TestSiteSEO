'use client'

interface TrackedButtonProps {
  children: React.ReactNode
  eventName: string
  eventParams?: Record<string, any>
  className?: string
  onClick?: () => void
}

export default function TrackedButton({ 
  children, 
  eventName, 
  eventParams = {},
  className = '',
  onClick
}: TrackedButtonProps) {
  const handleClick = () => {
    if (onClick) onClick()

    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, {
        ...eventParams,
        page_location: window.location.href,
        page_title: document.title,
        send_to: 'G-2JGL87FX4N'
      })
    }
  }

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  )
}