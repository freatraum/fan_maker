import type { FanSegment, LayoutCell } from '../../types/fan'

interface PatternLayerProps {
  cell: LayoutCell
  segment: FanSegment
}

function TextureLines({ cell, segment }: PatternLayerProps) {
  return (
    <g opacity="0.28">
      {Array.from({ length: 12 }, (_, index) => (
        <line
          key={index}
          x1={cell.centerX - 220 + index * 38}
          y1="40"
          x2={cell.centerX - 120 + index * 38}
          y2="570"
          stroke={segment.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

function TextureGrid({ cell, segment }: PatternLayerProps) {
  return (
    <g opacity="0.22">
      {Array.from({ length: 8 }, (_, index) => (
        <line
          key={`v-${index}`}
          x1={cell.centerX - 170 + index * 48}
          y1={cell.centerY - 210}
          x2={cell.centerX - 170 + index * 48}
          y2={cell.centerY + 210}
          stroke={segment.accent}
          strokeWidth="2"
        />
      ))}
      {Array.from({ length: 7 }, (_, index) => (
        <line
          key={`h-${index}`}
          x1={cell.centerX - 210}
          y1={cell.centerY - 160 + index * 48}
          x2={cell.centerX + 210}
          y2={cell.centerY - 160 + index * 48}
          stroke={segment.accent}
          strokeWidth="2"
        />
      ))}
    </g>
  )
}

function TextureDots({ cell, segment }: PatternLayerProps) {
  return (
    <g opacity="0.24">
      {Array.from({ length: 24 }, (_, index) => (
        <circle
          key={index}
          cx={cell.centerX - 180 + (index % 6) * 72}
          cy={cell.centerY - 150 + Math.floor(index / 6) * 72}
          r="7"
          fill={segment.accent}
        />
      ))}
    </g>
  )
}

function TextureWaves({ cell, segment }: PatternLayerProps) {
  return (
    <g opacity="0.28">
      {Array.from({ length: 6 }, (_, index) => (
        <path
          key={index}
          d={`M ${cell.centerX - 230} ${cell.centerY - 130 + index * 48} C ${cell.centerX - 160} ${cell.centerY - 166 + index * 48} ${cell.centerX - 110} ${cell.centerY - 94 + index * 48} ${cell.centerX - 40} ${cell.centerY - 130 + index * 48} S ${cell.centerX + 110} ${cell.centerY - 94 + index * 48} ${cell.centerX + 190} ${cell.centerY - 130 + index * 48}`}
          fill="none"
          stroke={segment.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

function TextureDiagonal({ cell, segment }: PatternLayerProps) {
  return (
    <g opacity="0.2">
      {Array.from({ length: 18 }, (_, index) => (
        <line
          key={index}
          x1={cell.centerX - 260 + index * 34}
          y1={cell.centerY + 210}
          x2={cell.centerX - 80 + index * 34}
          y2={cell.centerY - 230}
          stroke={segment.accent}
          strokeWidth="4"
        />
      ))}
    </g>
  )
}

export function PatternLayer({ cell, segment }: PatternLayerProps) {
  if (segment.pattern === 'curtain') {
    return <TextureLines cell={cell} segment={segment} />
  }

  if (segment.pattern === 'floral') {
    return <TextureGrid cell={cell} segment={segment} />
  }

  if (segment.pattern === 'stars') {
    return <TextureDots cell={cell} segment={segment} />
  }

  if (segment.pattern === 'waves') {
    return <TextureWaves cell={cell} segment={segment} />
  }

  if (segment.pattern === 'mascot') {
    return <TextureDiagonal cell={cell} segment={segment} />
  }

  return null
}
