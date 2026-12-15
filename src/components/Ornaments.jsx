import { motion } from 'framer-motion'

export const ease = [0.22, 0.7, 0.2, 1]

export const cardStagger = {
  hide: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
}

export const riseItem = {
  hide: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
}

/** Staggered animated item inside an invitation card. */
export function R({ as = 'div', className = '', style, children }) {
  const Comp = motion[as]
  return (
    <Comp variants={riseItem} className={className} style={style}>
      {children}
    </Comp>
  )
}

/** Ornamental divider matching the carved parchment style. variant: lotus | diamond | scroll */
export function Divider({ className = '', variant = 'lotus', color = '#785026' }) {
  return (
    <motion.svg variants={riseItem} viewBox="0 0 200 20" className={className} fill="none" stroke={color} strokeWidth="1.2" aria-hidden="true">
      {variant === 'scroll' ? (
        <>
          <path d="M100 10C90 2 78 2 74 8C70 14 80 18 84 12M100 10C110 2 122 2 126 8C130 14 120 18 116 12" />
          <path d="M74 10H22M126 10H178" />
          <path d="M100 4L104 10L100 16L96 10Z" fill={color} />
          <circle cx="18" cy="10" r="1.6" fill={color} />
          <circle cx="182" cy="10" r="1.6" fill={color} />
        </>
      ) : variant === 'diamond' ? (
        <>
          <path d="M24 10H88M112 10H176" />
          <path d="M100 3L107 10L100 17L93 10Z" fill={color} />
          <path d="M88 10L92 7V13ZM112 10L108 7V13Z" fill={color} />
        </>
      ) : (
        <>
          <path d="M20 10H80M120 10H180" />
          <path d="M100 2C104 6 104 10 100 14C96 10 96 6 100 2Z" fill={color} />
          <path d="M100 14C94 12 88 8 86 4C92 4 98 8 100 14ZM100 14C106 12 112 8 114 4C108 4 102 8 100 14Z" fill={color} opacity="0.82" />
          <path d="M80 10C85 7 87 13 91 10M120 10C115 7 113 13 109 10" />
        </>
      )}
    </motion.svg>
  )
}

/** Crisp line-art Ganesha crest displayed at the top of Wedding & Reception cards. */
export function GaneshaCrest({ className = '', color = '#7b5324' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 14L24 7L27 11L30 4L33 11L36 7L38 14Z" />
      <path d="M21 15H39" />
      <path d="M22 16C14 12 8 18 9 26C10 32 16 35 22 31" />
      <path d="M38 16C46 12 52 18 51 26C50 32 44 35 38 31" />
      <path d="M22 16C22 26 24 30 26 33C27 38 26 44 30 47C34 50 38 46 35 43" />
      <path d="M38 16C38 24 37 30 34 34" />
      <circle cx="26" cy="22" r="0.9" fill={color} />
      <circle cx="34" cy="22" r="0.9" fill={color} />
      <path d="M30 17V20" />
      <path d="M18 40C14 44 14 50 18 54H42C46 50 46 44 42 40" />
    </svg>
  )
}

export function InfoIcon({ name, className = '' }) {
  const stroke = { fill: 'none', stroke: '#2c190d', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {name === 'calendar' && (
        <g {...stroke}>
          <rect x="3" y="5" width="18" height="16" rx="2.5" fill="#2c190d" />
          <path d="M3 10H21" stroke="#f6e8c9" strokeWidth="1.6" />
          <path d="M8 3V6M16 3V6" />
          {[7.5, 11.2, 15].map((x) =>
            [13, 16.8].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="1.8" height="1.8" fill="#f6e8c9" stroke="none" />)
          )}
        </g>
      )}
      {name === 'clock' && (
        <g {...stroke}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7V12L15.5 14" />
        </g>
      )}
      {name === 'pin' && (
        <g>
          <path d="M12 2C7.6 2 5 5.2 5 9C5 14.2 12 22 12 22S19 14.2 19 9C19 5.2 16.4 2 12 2Z" fill="#2c190d" />
          <circle cx="12" cy="9" r="2.7" fill="#f6e8c9" />
        </g>
      )}
    </svg>
  )
}

export function InfoRow({ icon, children, className = '' }) {
  return (
    <R className={`flex w-full items-start gap-[2.2cqw] text-left ${className}`}>
      <InfoIcon name={icon} className="mt-[0.3cqw] w-[4.8cqw] shrink-0" />
      <div className="min-w-0 leading-[1.18]">{children}</div>
    </R>
  )
}
