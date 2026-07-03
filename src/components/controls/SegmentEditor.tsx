import { CirclePlus, Layers, Trash2 } from 'lucide-react'
import { patternOptions } from '../../data/options'
import type { FanPattern, FanSegment, FanSegmentImage } from '../../types/fan'
import { ControlSection } from './ControlSection'
import { SegmentImageControls } from './SegmentImageControls'

interface SegmentEditorProps {
  segments: FanSegment[]
  selectedSegment: FanSegment
  selectedSegmentId: string
  onSelectSegment: (id: string) => void
  onUpdateSegment: (id: string, patch: Partial<FanSegment>) => void
  onAddSegment: () => void
  onRemoveSegment: (id: string) => void
}

export function SegmentEditor({
  segments,
  selectedSegment,
  selectedSegmentId,
  onSelectSegment,
  onUpdateSegment,
  onAddSegment,
  onRemoveSegment,
}: SegmentEditorProps) {
  const updateImage = (patch: Partial<FanSegmentImage>) => {
    onUpdateSegment(selectedSegment.id, {
      image: {
        ...selectedSegment.image,
        ...patch,
      },
    })
  }

  return (
    <ControlSection title="分区图案" description="为每个拼接区设置颜色、纹样和标签" icon={Layers}>
      <div className="segment-list">
        {segments.map((segment) => (
          <button
            key={segment.id}
            type="button"
            className={`segment-chip ${segment.id === selectedSegmentId ? 'is-active' : ''}`}
            onClick={() => onSelectSegment(segment.id)}
          >
            <span className="chip-swatch" style={{ background: segment.fill }} />
            <span>{segment.name}</span>
          </button>
        ))}
      </div>

      <div className="inline-actions">
        <button type="button" className="secondary-action" onClick={onAddSegment}>
          <CirclePlus size={16} />
          添加分区
        </button>
        <button
          type="button"
          className="icon-action"
          title="删除当前分区"
          aria-label="删除当前分区"
          disabled={segments.length <= 3}
          onClick={() => onRemoveSegment(selectedSegment.id)}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <label className="field">
        <span>分区名称</span>
        <input
          value={selectedSegment.name}
          onChange={(event) => onUpdateSegment(selectedSegment.id, { name: event.target.value })}
        />
      </label>

      <div className="swatch-grid">
        <label className="color-field">
          <span>底色</span>
          <input
            type="color"
            value={selectedSegment.fill}
            onChange={(event) => onUpdateSegment(selectedSegment.id, { fill: event.target.value })}
          />
        </label>
        <label className="color-field">
          <span>强调色</span>
          <input
            type="color"
            value={selectedSegment.accent}
            onChange={(event) => onUpdateSegment(selectedSegment.id, { accent: event.target.value })}
          />
        </label>
      </div>

      <label className="field">
        <span>图案</span>
        <select
          value={selectedSegment.pattern}
          onChange={(event) =>
            onUpdateSegment(selectedSegment.id, { pattern: event.target.value as FanPattern })
          }
        >
          {patternOptions.map((pattern) => (
            <option key={pattern.value} value={pattern.value}>
              {pattern.label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>图案文字</span>
        <input
          value={selectedSegment.label}
          onChange={(event) => onUpdateSegment(selectedSegment.id, { label: event.target.value })}
          maxLength={16}
        />
      </label>

      <SegmentImageControls segment={selectedSegment} onUpdateImage={updateImage} />
    </ControlSection>
  )
}
