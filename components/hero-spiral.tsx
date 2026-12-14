'use client';

import { useEffect, useRef } from 'react';

/**
 * Home hero: a loop drawn as a spiral that never ends.
 *
 * The agent (red dot) always circles on the front ring, passing the four checkpoints of the core cycle
 * (the steps on the "What is a loop" page). The path it leaves behind sinks away from the viewer: older
 * laps drop lower, shrink toward a vanishing point and fade out, and every checkpoint the agent passed
 * leaves a dot that sinks with its lap, like commits going down into history.
 *
 * Everything is a function of age (how many laps ago the agent was there), so one formula draws each
 * frame. Rendered once on the server at a fixed phase, then animated by setting SVG attributes directly
 * (no React re-render per frame). Static under prefers-reduced-motion and paused while offscreen.
 */

const WIDTH = 360;
const HEIGHT = 340;
const CX = WIDTH / 2;
const CY = 112;
const R = 112; // front ring radius
const PITCH = 40; // depth of the lap finished one lap ago
const SINK = 1.7; // depth grows faster than age, so the latest lap stays close to the front ring
const FOCAL = 360; // perspective focal length
const TILT = (38 * Math.PI) / 180; // the camera looks down on the spiral: older laps sit lower
const TURNS = 5; // laps of history drawn before they have faded out
const CHUNKS_PER_TURN = 24; // the trail is drawn in short pieces, each with its own opacity and width
const POINTS_PER_CHUNK = 4;
const HEAD_CHUNKS = 6; // the newest quarter lap is drawn red, as the agent's own trail
const LAP_SECONDS = 9; // one lap per 9s, like the other loop diagrams

const CHECKPOINTS = ['Observe', 'Decide', 'Act', 'Check'];
const TAU = 2 * Math.PI;
const QUARTER = TAU / CHECKPOINTS.length;
// Checkpoints sit on the diagonals, clockwise from the top left, so their labels clear the spiral below.
const OFFSET = (-3 * Math.PI) / 4;
const checkpointAngle = (k: number) => OFFSET + k * QUARTER;

const CHUNKS = TURNS * CHUNKS_PER_TURN;
const HISTORY_DOTS = TURNS * CHECKPOINTS.length;

type Point = { x: number; y: number; s: number };

/** Project a point at `angle` around the axis, `depth` behind the front ring. */
function project(angle: number, depth: number, radius = R): Point {
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  const y2 = y * Math.cos(TILT) + depth * Math.sin(TILT);
  const z2 = -y * Math.sin(TILT) + depth * Math.cos(TILT);
  const s = FOCAL / (FOCAL + z2);
  return { x: CX + x * s, y: CY + y2 * s, s };
}

/** How far behind the front ring something `laps` laps old sits. */
const depthOf = (laps: number) => PITCH * laps ** SINK;

/** Opacity of something `laps` laps old: 1 at the front, 0 at the back. */
const fade = (laps: number) => Math.max(0, 1 - laps / TURNS) ** 1.5;

const f = (n: number) => n.toFixed(2);

/** The front ring, where the agent always is. */
const frontRing = (() => {
  const pts = Array.from({ length: 96 }, (_, i) => project((i / 96) * TAU, 0));
  return `M${pts.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}Z`;
})();

type ChunkAttrs = { d: string; opacity: string; width: string };
type DotAttrs = { cx: string; cy: string; r: string; opacity: string };

/** Everything that moves, for the agent's angle `head` (it only ever grows). */
function frame(head: number) {
  // The trail, newest first: chunk i covers ages i/CHUNKS_PER_TURN to (i+1)/CHUNKS_PER_TURN laps.
  const chunks: ChunkAttrs[] = [];
  for (let i = 0; i < CHUNKS; i++) {
    const pts: Point[] = [];
    for (let j = 0; j <= POINTS_PER_CHUNK; j++) {
      const laps = (i + j / POINTS_PER_CHUNK) / CHUNKS_PER_TURN;
      pts.push(project(head - laps * TAU, depthOf(laps)));
    }
    const mid = (i + 0.5) / CHUNKS_PER_TURN;
    const scale = pts.reduce((sum, p) => sum + p.s, 0) / pts.length;
    chunks.push({
      d: `M${pts.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}`,
      opacity: f(fade(mid)),
      width: f(3 * scale),
    });
  }

  // A dot at every checkpoint the agent has passed, newest first.
  const lastPassed = Math.floor((head - OFFSET) / QUARTER);
  const dots: DotAttrs[] = [];
  for (let i = 0; i < HISTORY_DOTS; i++) {
    const angle = OFFSET + (lastPassed - i) * QUARTER;
    const laps = (head - angle) / TAU;
    const p = project(angle, depthOf(laps));
    dots.push({ cx: f(p.x), cy: f(p.y), r: f(4.5 * p.s), opacity: f(fade(laps)) });
  }

  const agent = project(head, 0);
  return { chunks, dots, agent: { cx: f(agent.x), cy: f(agent.y) } };
}

// The phase the server renders and reduced motion shows: just past "Act".
const START = checkpointAngle(2) + 0.4;

// Draw from the oldest forward, so newer laps sit on top of older ones.
const oldestFirst = (n: number) => Array.from({ length: n }, (_, i) => n - 1 - i);

export function HeroSpiral() {
  const svgRef = useRef<SVGSVGElement>(null);
  const initial = frame(START);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const byIndex = <T extends Element>(attr: string) => {
      const els: T[] = [];
      svg.querySelectorAll<T>(`[${attr}]`).forEach((el) => {
        els[Number(el.getAttribute(attr))] = el;
      });
      return els;
    };
    const chunkEls = byIndex<SVGPathElement>('data-chunk');
    const dotEls = byIndex<SVGCircleElement>('data-dot');
    const agentEls = Array.from(svg.querySelectorAll<SVGCircleElement>('[data-agent]'));

    let raf = 0;
    let last = performance.now();
    let head = START;

    const tick = (now: number) => {
      // Clamp the step so a tab coming back from the background doesn't jump laps.
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      head += (dt / LAP_SECONDS) * TAU;
      const next = frame(head);
      next.chunks.forEach((c, i) => {
        chunkEls[i].setAttribute('d', c.d);
        chunkEls[i].setAttribute('stroke-opacity', c.opacity);
        chunkEls[i].setAttribute('stroke-width', c.width);
      });
      next.dots.forEach((d, i) => {
        dotEls[i].setAttribute('cx', d.cx);
        dotEls[i].setAttribute('cy', d.cy);
        dotEls[i].setAttribute('r', d.r);
        dotEls[i].setAttribute('fill-opacity', d.opacity);
      });
      for (const el of agentEls) {
        el.setAttribute('cx', next.agent.cx);
        el.setAttribute('cy', next.agent.cy);
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-72 sm:w-96" aria-hidden="true">
      {/* History: the trail and the checkpoint dots it left, sinking and fading with age. */}
      <g className="fill-none stroke-loop-blue" strokeLinejoin="round">
        {oldestFirst(CHUNKS).map((i) => (
          <path
            key={i}
            data-chunk={i}
            d={initial.chunks[i].d}
            strokeOpacity={initial.chunks[i].opacity}
            strokeWidth={initial.chunks[i].width}
            className={i < HEAD_CHUNKS ? 'stroke-fd-primary' : undefined}
          />
        ))}
      </g>
      <g className="fill-loop-blue">
        {oldestFirst(HISTORY_DOTS).map((i) => (
          <circle
            key={i}
            data-dot={i}
            cx={initial.dots[i].cx}
            cy={initial.dots[i].cy}
            r={initial.dots[i].r}
            fillOpacity={initial.dots[i].opacity}
          />
        ))}
      </g>

      {/* The front ring: the lap in progress, where the agent always is. */}
      <path d={frontRing} className="fill-none stroke-fd-muted-foreground/45" strokeWidth="1.5" strokeDasharray="5 7" />
      {CHECKPOINTS.map((label, k) => {
        const a = checkpointAngle(k);
        const p = project(a, 0);
        const right = Math.cos(a) > 0;
        return (
          <g key={label}>
            <circle cx={p.x} cy={p.y} r="6" className="fill-fd-card stroke-fd-foreground/60" strokeWidth="1.5" />
            <text
              x={p.x + (right ? 14 : -14)}
              y={p.y + (Math.sin(a) > 0 ? 6 : -6)}
              textAnchor={right ? 'start' : 'end'}
              dominantBaseline="central"
              className="fill-fd-muted-foreground font-mono text-[10px] uppercase tracking-widest"
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* The agent: the one red focal point. */}
      <circle data-agent="" cx={initial.agent.cx} cy={initial.agent.cy} r="13" className="fill-fd-primary/20" />
      <circle data-agent="" cx={initial.agent.cx} cy={initial.agent.cy} r="7" className="fill-fd-primary" />
    </svg>
  );
}
