import { useId } from 'react'

type LogoProps = {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className = '', showWordmark = true }: LogoProps) {
  const gradientId = useId()

  return (
    <a href="#hero" className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`} aria-label="Sahel Hub">
      <svg
        viewBox="0 0 72 56"
        className="h-7 w-auto shrink-0 sm:h-9"
        aria-hidden="true"
        fill="none"
      >
        <path
          fill="currentColor"
          d="M6 6h16.2c8.1 0 13.3 4.3 13.3 11.1 0 4.3-2.3 7.5-6.2 9.1 4.9 1.5 8 5.3 8 10.6C37.3 45.6 31.6 51 22.6 51H6V6zm11.8 9.2v8.6h3.7c3.1 0 4.9-1.5 4.9-4.3s-1.8-4.3-4.9-4.3h-3.7zm0 16.8v9.6h4.4c3.6 0 5.7-1.8 5.7-4.8s-2.1-4.8-5.7-4.8h-4.4z"
        />
        <path
          fill={`url(#${gradientId})`}
          d="M42 8h8.2v14.2H62v7.2H50.2V48H42V8z"
        />
        <path
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          strokeLinecap="round"
          d="M24 30c11 2 22 1.6 30-2.2"
        />
        <defs>
          <linearGradient id={gradientId} x1="24" y1="28" x2="62" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF7A45" />
            <stop offset="1" stopColor="#F15A24" />
          </linearGradient>
        </defs>
      </svg>

      {showWordmark && (
        <>
          <span className="hidden h-7 w-px bg-sand/25 sm:block sm:h-8" aria-hidden="true" />
          <span className="font-display leading-none tracking-tight">
            <span className="block text-[0.82rem] font-bold text-sand sm:text-[0.95rem]">Sahel</span>
            <span className="block text-[0.82rem] font-bold text-ember sm:text-[0.95rem]">Hub</span>
          </span>
        </>
      )}
    </a>
  )
}
