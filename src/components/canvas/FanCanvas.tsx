import { forwardRef, useMemo } from 'react'
import type { ExportContentMode, FanDesign } from '../../types/fan'
import { fanOutlinePath, fanViewBox, getFanGeometry, getLayoutCells } from '../../utils/geometry'
import { PatternLayer } from './PatternLayer'
import { RibLayer } from './RibLayer'
import { SegmentImageLayer } from './SegmentImageLayer'
import { TextLayer } from './TextLayer'

interface FanCanvasProps {
  design: FanDesign
  selectedSegmentId: string
  onSelectSegment: (id: string) => void
  exportMode?: ExportContentMode
  showSelection?: boolean
}

export const FanCanvas = forwardRef<SVGSVGElement, FanCanvasProps>(
  ({ design, selectedSegmentId, onSelectSegment, exportMode = 'full', showSelection = true }, ref) => {
    const cells = useMemo(() => getLayoutCells(design), [design])
    const geometry = useMemo(() => getFanGeometry(design.settings.arc), [design.settings.arc])
    const showFanHardware = exportMode === 'full'
    const segmentsById = useMemo(
      () => new Map(design.segments.map((segment) => [segment.id, segment])),
      [design.segments],
    )

    return (
      <div className="canvas-stage">
        <svg
          ref={ref}
          className="fan-svg"
          viewBox={`0 0 ${fanViewBox.width} ${fanViewBox.height}`}
          role="img"
          aria-label="可编辑的折扇设计稿"
        >
          <defs>
            <clipPath id="fan-clip">
              <path d={fanOutlinePath(geometry)} />
            </clipPath>
            <pattern id="silk-texture" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M 0 22 L 22 0" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="4" />
            </pattern>
            <pattern id="bamboo-texture" width="34" height="18" patternUnits="userSpaceOnUse">
              <path d="M 0 9 H 34" stroke="#4b2c17" strokeOpacity="0.16" strokeWidth="2" />
              <path d="M 17 0 V 18" stroke="#4b2c17" strokeOpacity="0.1" strokeWidth="1.5" />
            </pattern>
            {cells.map((cell) => (
              <clipPath key={cell.id} id={`clip-${cell.id}`}>
                <path d={cell.path} />
              </clipPath>
            ))}
          </defs>

          {showFanHardware && <rect width={fanViewBox.width} height={fanViewBox.height} fill="#fffaf0" />}
          {showFanHardware && <path d={fanOutlinePath(geometry)} fill="#f9e8ca" />}

          {cells.map((cell) => {
            const segment = segmentsById.get(cell.segmentId) ?? design.segments[0]
            const selected = segment.id === selectedSegmentId

            return (
              <g key={cell.id} clipPath="url(#fan-clip)">
                <path
                  className="fan-cell"
                  d={cell.path}
                  fill={segment.fill}
                  stroke="#111"
                  strokeWidth={showFanHardware ? 1.5 : 0}
                  strokeOpacity={showFanHardware ? 0.32 : 0}
                  onClick={() => onSelectSegment(segment.id)}
                />
                <g clipPath={`url(#clip-${cell.id})`} pointerEvents="none">
                  <g opacity={segment.image.enabled && segment.image.src ? 0.38 : 1}>
                    <PatternLayer cell={cell} segment={segment} />
                  </g>
                  <SegmentImageLayer cell={cell} image={segment.image} />
                </g>
                {showSelection && selected && (
                  <path
                    d={cell.path}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeOpacity="0.9"
                    pointerEvents="none"
                  />
                )}
              </g>
            )
          })}

          {showFanHardware && design.settings.finish !== 'matte' && (
            <path
              d={fanOutlinePath(geometry)}
              fill={design.settings.finish === 'silk' ? 'url(#silk-texture)' : 'url(#bamboo-texture)'}
              clipPath="url(#fan-clip)"
            />
          )}

          <TextLayer
            text={design.text}
            showMeasurements={design.settings.showMeasurements}
            sizeLabel={design.settings.sizeLabel}
          />
          {showFanHardware && <RibLayer settings={design.settings} />}
          {showFanHardware && (
            <path
              d={fanOutlinePath(geometry)}
              fill="none"
              stroke={design.settings.frameColor}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </div>
    )
  },
)

FanCanvas.displayName = 'FanCanvas'
