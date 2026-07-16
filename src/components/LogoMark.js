import React from 'react';

/**
 * LogoMark – inline SVG recreation of the Incipere Global Foundation mark.
 * A stylised letter "I" formed by a tall blue figure being gripped at the
 * top by a green fist, symbolising solidarity and support.
 *
 * Props:
 *   size   – CSS size for height (width auto). Defaults to "48px".
 *   title  – Accessible title. Defaults to "Incipere Global Foundation".
 */
export default function LogoMark({ size = '48px', title = 'Incipere Global Foundation', ...rest }) {
  const blue = '#1E66B8';
  const green = '#7DC242';

  return (
    <svg
      role="img"
      aria-label={title}
      viewBox="0 0 120 160"
      height={size}
      width="auto"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <title>{title}</title>

      {/* Blue "I" figure: head + tapered body + base */}
      {/* Head (small rounded top peeking above the fist) */}
      <circle cx="55" cy="18" r="10" fill={blue} />

      {/* Body of the I – tapers slightly outward toward the base */}
      <path
        d="M44 38
           Q44 30 55 30
           Q66 30 66 38
           L70 150
           Q70 156 64 156
           L46 156
           Q40 156 40 150
           Z"
        fill={blue}
      />

      {/* Green fist gripping the figure */}
      <g fill={green}>
        {/* Palm / back of hand */}
        <path
          d="M10 40
             Q10 22 30 22
             L74 22
             Q86 22 86 34
             L86 70
             Q86 84 72 84
             L30 84
             Q10 84 10 66
             Z"
        />
        {/* Thumb wrapping over the top */}
        <path
          d="M30 22
             Q34 6 50 6
             Q64 6 64 18
             Q64 28 54 30
             Z"
        />
        {/* Knuckle creases for finger definition */}
        <path d="M22 42 Q44 36 78 42" stroke="#5fa82f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M22 54 Q44 48 78 54" stroke="#5fa82f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M22 66 Q44 60 78 66" stroke="#5fa82f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Small green accent at base (echo of the banner colour) */}
      <rect x="36" y="148" width="40" height="10" rx="2" fill={green} />
    </svg>
  );
}
