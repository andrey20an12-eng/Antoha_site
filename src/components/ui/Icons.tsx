import type { SVGProps } from 'react'

/** Иконки v4: линия 1.5–1.8, скруглённые концы. Все декоративные (aria-hidden) — смысл несёт подпись рядом. */
type P = SVGProps<SVGSVGElement> & { size?: number }

const base = ({ size = 18, ...rest }: P) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  className: 'icon',
  ...rest,
})

export const ArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowDiag = (p: P) => (
  <svg {...base({ strokeWidth: 1.6, ...p })}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)

export const Play = (p: P) => (
  <svg {...base({ size: 28, ...p })} fill="currentColor" stroke="none">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
)

export const SoundOn = (p: P) => (
  <svg {...base({ size: 20, strokeWidth: 1.7, ...p })}>
    <path d="M4 10v4h4l5 4V6L8 10z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    <path d="M19 6a8.5 8.5 0 0 1 0 12" />
  </svg>
)

export const SoundOff = (p: P) => (
  <svg {...base({ size: 20, strokeWidth: 1.7, ...p })}>
    <path d="M4 10v4h4l5 4V6L8 10z" />
    <path d="M17 10l4 4M21 10l-4 4" />
  </svg>
)

export const Telegram = (p: P) => (
  <svg {...base({ size: 22, strokeWidth: 1.7, ...p })}>
    <path d="M21 4L3 11l6 2 2 6 3-4 5 4z" />
    <path d="M9 13l9-7" />
  </svg>
)

export const Phone = (p: P) => (
  <svg {...base({ size: 21, strokeWidth: 1.7, ...p })}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
)

export const Chat = (p: P) => (
  <svg {...base({ size: 21, strokeWidth: 1.7, ...p })}>
    <path d="M4 5h16v11H9l-5 4z" />
  </svg>
)

export const Mail = (p: P) => (
  <svg {...base({ size: 21, strokeWidth: 1.7, ...p })}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)

export const Close = (p: P) => (
  <svg {...base({ size: 20, ...p })}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

/** Иконка канала связи для панели на телефоне */
export const ContactIcon = ({ kind, ...p }: P & { kind: string }) => {
  switch (kind) {
    case 'telegram':
    case 'channel':
      return <Telegram {...p} />
    case 'phone':
      return <Phone {...p} />
    case 'email':
      return <Mail {...p} />
    default:
      return <Chat {...p} />
  }
}
