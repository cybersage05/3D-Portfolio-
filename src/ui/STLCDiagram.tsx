import { useState } from 'react'

const STEPS = [
  {
    label: 'Requirements',
    detail: 'Analyze test requirements, identify scope, objectives, and risk areas. Align with customer and development teams.',
  },
  {
    label: 'Test Planning',
    detail: 'Define test strategy, estimate effort, allocate resources, and establish timelines and entry/exit criteria.',
  },
  {
    label: 'Test Design',
    detail: 'Author test cases, define test data, structure execution scenarios, and review coverage with stakeholders.',
  },
  {
    label: 'Environment Setup',
    detail: 'Configure test environments, install firmware builds, validate toolchains, and confirm environment readiness.',
  },
  {
    label: 'Test Execution',
    detail: 'Execute test cases, log results, capture evidence, report defects, and track pass/fail metrics.',
  },
  {
    label: 'Defect Tracking',
    detail: 'Triage defects with development teams, retest fixes, verify resolutions, and update test status.',
  },
  {
    label: 'Closure',
    detail: 'Compile test summary report, document lessons learned, capture metrics, and obtain release sign-off.',
  },
]

const NODE_H = 28
const NODE_W = 220
const ROW_STEP = 50
const CX = 140
const TOTAL_H = NODE_H + (STEPS.length - 1) * ROW_STEP + NODE_H / 2

/** SVG-based interactive STLC flow with hover step expansion. */
export function STLCDiagram() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-3">
      <p className="mb-3 text-[0.55rem] tracking-[0.4em] uppercase text-sky-300/55">
        Software Testing Life Cycle
      </p>

      <svg
        viewBox={`0 0 280 ${TOTAL_H}`}
        className="w-full"
        style={{ maxHeight: 300, overflow: 'visible' }}
        aria-label="STLC Flow Diagram"
      >
        <defs>
          <style>{`
            @keyframes stlc-flow { to { stroke-dashoffset: -12; } }
            .sf { stroke: rgba(56,189,248,0.3); stroke-width: 1; fill: none;
                  stroke-dasharray: 3 3; animation: stlc-flow 1.6s linear infinite; }
            .sf-active { stroke: rgba(56,189,248,0.7); }
          `}</style>
        </defs>

        {/* Connector lines */}
        {STEPS.slice(0, -1).map((_, i) => {
          const y1 = i * ROW_STEP + NODE_H / 2
          const y2 = (i + 1) * ROW_STEP - NODE_H / 2
          const isActive = active === i || active === i + 1
          return (
            <line
              key={i}
              className={`sf ${isActive ? 'sf-active' : ''}`}
              x1={CX}
              y1={y1}
              x2={CX}
              y2={y2}
              style={{ animationDelay: `${i * 0.18}s` }}
            />
          )
        })}

        {/* Step nodes */}
        {STEPS.map((step, i) => {
          const cy = i * ROW_STEP
          const isActive = active === i
          return (
            <g
              key={step.label}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              role="button"
              tabIndex={0}
              aria-label={step.label}
            >
              {/* Node background */}
              <rect
                x={CX - NODE_W / 2}
                y={cy - NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx={5}
                fill={isActive ? 'rgba(56,189,248,0.12)' : 'rgba(255,255,255,0.04)'}
                stroke={isActive ? 'rgba(56,189,248,0.55)' : 'rgba(255,255,255,0.14)'}
                strokeWidth={0.8}
              />
              {/* Step number circle */}
              <circle
                cx={CX - NODE_W / 2 + 16}
                cy={cy}
                r={7}
                fill={isActive ? 'rgba(56,189,248,0.25)' : 'rgba(255,255,255,0.07)'}
                stroke={isActive ? 'rgba(56,189,248,0.6)' : 'rgba(255,255,255,0.2)'}
                strokeWidth={0.7}
              />
              <text
                x={CX - NODE_W / 2 + 16}
                y={cy}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={isActive ? 'rgba(56,189,248,0.9)' : 'rgba(255,255,255,0.45)'}
                fontSize={7}
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                {i + 1}
              </text>
              {/* Label */}
              <text
                x={CX - NODE_W / 2 + 30}
                y={cy}
                dominantBaseline="middle"
                fill={isActive ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.68)'}
                fontSize={9}
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                {step.label}
              </text>
              {/* Active indicator dot */}
              {isActive && (
                <circle cx={CX + NODE_W / 2 - 10} cy={cy} r={2.5} fill="rgba(56,189,248,0.7)" />
              )}
            </g>
          )
        })}
      </svg>

      {/* Tooltip rendered as HTML below the SVG */}
      <div
        className="mt-2 min-h-[2.5rem] rounded-lg border border-sky-400/20 bg-sky-400/5 px-3 py-2 transition-all duration-200"
        style={{ opacity: active !== null ? 1 : 0.3 }}
      >
        <p className="text-[0.62rem] leading-relaxed text-sky-100/70">
          {active !== null ? STEPS[active].detail : 'Hover a step to see details.'}
        </p>
      </div>
    </div>
  )
}
