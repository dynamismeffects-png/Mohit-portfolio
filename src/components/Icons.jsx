export function ArrowUpRight({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function ArrowLeft({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="m15 6-6 6 6 6M9 12h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function ArrowDown({ size = 22 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function PlayIcon({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="m9 7 8 5-8 5V7Z" fill="currentColor" /></svg>
}

export function WhatsAppIcon({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M20 11.6a8 8 0 0 1-11.9 7l-4.1 1 1.1-4A8 8 0 1 1 20 11.6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M8.4 7.9c.3-.5.5-.5.9-.5.2 0 .4 0 .6.5l.7 1.6c.1.3 0 .5-.2.7l-.5.6c-.2.2-.1.5.1.8.5.9 1.3 1.6 2.2 2.1.3.2.6.2.8 0l.7-.8c.2-.2.4-.3.7-.2l1.7.8c.3.1.5.3.5.6 0 .5-.3 1.3-.8 1.7-.5.4-1.3.7-2.1.5-1.1-.3-2.7-.9-4.3-2.4-1.3-1.2-2.2-2.7-2.5-3.8-.3-.8.1-1.7.5-2.2Z" fill="currentColor"/></svg>
}

export function MenuIcon({ open = false }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">{open ? <><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" /></> : <><path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" /></>}</svg>
}
