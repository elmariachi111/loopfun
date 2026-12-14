import type { SVGProps } from 'react';

/**
 * Which mark the site shows in the nav and footer. The spiral is on trial: to roll back, set this to
 * 'classic'. The favicon (app/icon.svg) and share cards still use the classic tile either way.
 */
const LOGO_STYLE: 'spiral' | 'classic' = 'spiral';

/** The loop.fun mark, in the style chosen above. */
export function LoopMark(props: SVGProps<SVGSVGElement>) {
  return LOGO_STYLE === 'spiral' ? <LoopMarkSpiral {...props} /> : <LoopMarkClassic {...props} />;
}

/** The classic loop.fun mark: an open loop with a single agent "dot" travelling on it. */
export function LoopMarkClassic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 4a12 12 0 1 1-11.3 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M2.2 8.4 4.7 12l3.9-1.9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="3.2" fill="currentColor" />
    </svg>
  );
}

/**
 * The spiral mark: the home page hero in miniature. The agent dot sits on the front lap; earlier laps
 * sink below it, smaller and fainter. Drawn with the hero's projection (components/hero-spiral.tsx),
 * then frozen as literal paths so it can be copied like the classic mark.
 */
export function LoopMarkSpiral(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeLinejoin="round">
        <path
          d="M7.7 24.2L8.9 25.7L10.6 27.1L12.5 28.2L14.6 28.9L16.8 29.3L19 29.3L21 28.9L22.7 28.2L24.1 27.3L25.1 26.2L25.7 24.9L25.9 23.7L25.7 22.5L25.2 21.3L24.4 20.3L23.3 19.4"
          strokeOpacity="0.2"
          strokeWidth="2.8"
        />
        <path
          d="M6.8 15.3L8.1 16.8L9.9 18.2L12 19.2L14.4 20L16.9 20.4L19.3 20.4L21.5 20.1L23.4 19.5L25 18.6L26.1 17.6L26.7 16.5L26.9 15.4L26.6 14.3L26.1 13.2L25.1 12.3L24 11.6L22.6 11L21.1 10.6L19.4 10.3L17.7 10.3L16 10.5L14.3 10.9L12.7 11.5L11.1 12.3L9.7 13.3L8.5 14.5L7.5 15.9L6.8 17.4L6.4 19L6.5 20.7L6.9 22.5L7.7 24.2"
          strokeOpacity="0.5"
          strokeWidth="2.8"
        />
        <path
          d="M5.9 7.1L7.3 8.3L9.2 9.4L11.6 10.4L14.2 11L16.9 11.3L19.6 11.3L22.1 11.1L24.2 10.5L25.9 9.7L27 8.8L27.7 7.8L27.9 6.8L27.6 5.8L26.9 4.9L25.9 4.2L24.6 3.5L23.1 3L21.5 2.7L19.7 2.5L17.9 2.5L16 2.7L14.1 3L12.3 3.6L10.7 4.3L9.1 5.2L7.8 6.3L6.7 7.6L5.9 9L5.5 10.5L5.4 12.1L5.9 13.7L6.8 15.3"
          strokeWidth="3.1"
        />
      </g>
      <circle cx="5.9" cy="7.1" r="3.3" fill="currentColor" />
    </svg>
  );
}
