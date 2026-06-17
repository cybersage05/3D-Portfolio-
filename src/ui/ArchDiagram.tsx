/** SVG-based animated AT&T prepaid platform architecture diagram. */
export function ArchDiagram() {
  const BLUE = '#38BDF8'
  const GREEN = '#7ec8a4'
  const GOLD = '#e8b34b'
  const TEXT = 'rgba(255,255,255,0.82)'
  const STROKE = 'rgba(255,255,255,0.12)'

  // Node renderer: glassmorphism rect + label
  const node = (
    label: string,
    cx: number,
    cy: number,
    w: number,
    accent: string,
    sub?: string,
  ) => {
    const h = sub ? 34 : 26
    return (
      <g key={label}>
        <rect
          x={cx - w / 2}
          y={cy - h / 2}
          width={w}
          height={h}
          rx={5}
          fill="rgba(255,255,255,0.05)"
          stroke={accent}
          strokeWidth={0.8}
          strokeOpacity={0.65}
        />
        <text
          x={cx}
          y={sub ? cy - 5 : cy}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={TEXT}
          fontSize={8.5}
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.06em"
        >
          {label}
        </text>
        {sub && (
          <text
            x={cx}
            y={cy + 9}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(255,255,255,0.42)"
            fontSize={7}
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            letterSpacing="0.04em"
          >
            {sub}
          </text>
        )}
      </g>
    )
  }

  // Path data for each connection (bottom of source → top of target)
  const paths = [
    { d: 'M160,37 L160,67',                            delay: '0s'    },  // Sub → Charging
    { d: 'M160,93 L160,123',                           delay: '0.25s' },  // Charging → Mediation
    { d: 'M160,149 L160,162 L72,162 L72,190',          delay: '0.5s'  },  // Mediation → OpDB
    { d: 'M160,149 L160,162 L248,162 L248,190',        delay: '0.6s'  },  // Mediation → RepDB
    { d: 'M72,216 L72,240 L160,240 L160,254',          delay: '0.85s' },  // OpDB → API
    { d: 'M248,216 L248,240 L160,240 L160,254',        delay: '0.95s' },  // RepDB → API
    { d: 'M160,280 L160,294 L57,294 L57,308',          delay: '1.2s'  },  // API → SelfCare
    { d: 'M160,280 L160,308',                          delay: '1.25s' },  // API → KIC
    { d: 'M160,280 L160,294 L263,294 L263,308',        delay: '1.3s'  },  // API → Reseller
    { d: 'M57,334 L57,356 L160,356 L160,370',          delay: '1.55s' },  // SelfCare → Web
    { d: 'M160,334 L160,370',                          delay: '1.6s'  },  // KIC → Web
    { d: 'M263,334 L263,356 L160,356 L160,370',        delay: '1.65s' },  // Reseller → Web
  ]

  // Packet paths for animateMotion (main spine + key branches)
  const packets = [
    { path: 'M160,37 L160,67',                            dur: '1.2s', delay: '0s',    color: BLUE  },
    { path: 'M160,93 L160,123',                           dur: '1.2s', delay: '0.4s',  color: BLUE  },
    { path: 'M160,149 L160,162 L72,162 L72,190',          dur: '1.6s', delay: '0.8s',  color: GREEN },
    { path: 'M160,149 L160,162 L248,162 L248,190',        dur: '1.6s', delay: '1.0s',  color: GREEN },
    { path: 'M72,216 L72,240 L160,240 L160,254',          dur: '1.5s', delay: '1.4s',  color: BLUE  },
    { path: 'M160,280 L160,294 L57,294 L57,308',          dur: '1.4s', delay: '1.8s',  color: BLUE  },
    { path: 'M160,334 L160,370',                          dur: '1.0s', delay: '2.1s',  color: GOLD  },
  ]

  return (
    <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-3">
      <p className="mb-2 text-[0.55rem] tracking-[0.4em] uppercase text-sky-300/55">
        Platform Architecture · AT&amp;T Prepaid
      </p>
      <svg
        viewBox="0 0 320 400"
        className="w-full"
        style={{ maxHeight: 340 }}
        aria-label="AT&T Prepaid Platform Architecture Diagram"
      >
        <defs>
          <style>{`
            @keyframes arch-flow { to { stroke-dashoffset: -14; } }
            .af { stroke: rgba(56,189,248,0.35); stroke-width: 1; fill: none;
                  stroke-dasharray: 4 3; animation: arch-flow 1.8s linear infinite; }
          `}</style>
        </defs>

        {/* Connection lines */}
        {paths.map((p, i) => (
          <path
            key={i}
            className="af"
            d={p.d}
            style={{ animationDelay: p.delay }}
          />
        ))}

        {/* Animated data packets */}
        {packets.map((pk, i) => (
          <circle key={i} r="2.2" fill={pk.color} opacity={0.85}>
            <animateMotion
              dur={pk.dur}
              repeatCount="indefinite"
              begin={pk.delay}
              path={pk.path}
            />
          </circle>
        ))}

        {/* Nodes */}
        {node('Subscriber', 160, 24, 120, GOLD)}
        {node('Charging System', 160, 80, 142, BLUE)}
        {node('Mediation', 160, 136, 130, BLUE)}
        {node('Operational DB', 72, 203, 118, GREEN, 'Usage · Transactions')}
        {node('Reporting DB', 248, 203, 118, GREEN, 'Analytics · Reports')}
        {node('API Layer', 160, 267, 120, BLUE)}
        {node('Self Care', 57, 321, 88, BLUE)}
        {node('KIC Care', 160, 321, 88, BLUE)}
        {node('Reseller Care', 263, 321, 88, BLUE)}
        {node('Web Applications', 160, 383, 148, GOLD)}
      </svg>
    </div>
  )
}
