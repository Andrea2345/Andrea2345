// Minimal inline icon set — kept dependency-free.
export function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.5 2h-3.2v13.7a3.1 3.1 0 1 1-2.5-3v-3.2a6.3 6.3 0 1 0 5.7 6.3V8.9a7.6 7.6 0 0 0 4.5 1.5V7.2A4.4 4.4 0 0 1 16.5 2Z" />
    </svg>
  )
}

export function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 9v6l5-3-5-3Z" />
    </svg>
  )
}

export function TwitchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4 3 3 6v13h5v2h3l2-2h4l4-4V3H4Z" />
      <path d="M13 8v5M17 8v5" strokeLinecap="round" />
    </svg>
  )
}

export const ICONS = {
  tiktok: TikTokIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  twitch: TwitchIcon,
}
