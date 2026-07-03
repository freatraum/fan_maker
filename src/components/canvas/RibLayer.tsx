import type { FanSettings } from '../../types/fan'
import { describeArcPath, getFanGeometry, polarToCartesian } from '../../utils/geometry'

interface RibLayerProps {
  settings: FanSettings
}

export function RibLayer({ settings }: RibLayerProps) {
  const geometry = getFanGeometry(settings.arc)
  const ribCount = Math.max(8, settings.ribCount)
  const span = geometry.endAngle - geometry.startAngle
  const ribWidth = 2.6
  const guardWidth = 4.6
  const handleBand = Math.max(8, Math.min(12, geometry.innerRadius * 0.07))
  const pivotX = geometry.centerX
  const pivotY = geometry.centerY
  const baseRx = 50 + geometry.innerRadius * 0.08
  const baseRy = 18
  const baseCy = pivotY + 30

  return (
    <g>
      <g clipPath="url(#fan-clip)">
        {Array.from({ length: ribCount }, (_, index) => {
          const angle = geometry.startAngle + (span / (ribCount - 1)) * index
          const inner = polarToCartesian(geometry.innerRadius + 8, angle, geometry)
          const outer = polarToCartesian(geometry.outerRadius - 8, angle, geometry)

          return (
            <line
              key={`seam-${index}`}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke="#120d0b"
              strokeWidth={index % 4 === 0 ? 1 : 0.65}
              strokeOpacity={index % 4 === 0 ? 0.3 : 0.18}
            />
          )
        })}
      </g>

      <g>
        {Array.from({ length: ribCount }, (_, index) => {
          const angle = geometry.startAngle + (span / (ribCount - 1)) * index
          const end = polarToCartesian(geometry.innerRadius + handleBand, angle, geometry)
          const isGuard = index === 0 || index === ribCount - 1

          return (
            <line
              key={`rib-${index}`}
              x1={pivotX}
              y1={pivotY}
              x2={end.x}
              y2={end.y}
              stroke={isGuard ? settings.ribColor : index % 2 === 0 ? settings.ribColor : settings.guardColor}
              strokeWidth={isGuard ? guardWidth : ribWidth}
              strokeLinecap="round"
            />
          )
        })}
      </g>

      <path
        d={describeArcPath(
          geometry.innerRadius - 1,
          geometry.innerRadius + handleBand,
          geometry.startAngle,
          geometry.endAngle,
          geometry,
        )}
        fill={settings.ribColor}
      />
      <ellipse
        className="fan-pivot-base"
        cx={pivotX}
        cy={baseCy}
        rx={baseRx}
        ry={baseRy}
        fill={settings.ribColor}
      />
    </g>
  )
}
