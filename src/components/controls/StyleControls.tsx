import { Fan, Ruler, Waves } from 'lucide-react'
import { finishOptions } from '../../data/options'
import type { FanFinish, FanSettings } from '../../types/fan'
import { ControlSection } from './ControlSection'

interface StyleControlsProps {
  settings: FanSettings
  onSettingsChange: (patch: Partial<FanSettings>) => void
}

export function StyleControls({ settings, onSettingsChange }: StyleControlsProps) {
  const updateArc = (patch: Partial<FanSettings['arc']>) => {
    onSettingsChange({
      arc: {
        ...settings.arc,
        ...patch,
      },
    })
  }

  return (
    <ControlSection title="扇子样式" description="尺寸、圆弧、扇骨、外框和纸面质感" icon={Fan}>
      <label className="field">
        <span>尺寸标记</span>
        <input
          value={settings.sizeLabel}
          onChange={(event) => onSettingsChange({ sizeLabel: event.target.value })}
          maxLength={8}
        />
      </label>

      <label className="field">
        <span>扇骨数量</span>
        <input
          type="range"
          min="12"
          max="36"
          value={settings.ribCount}
          onChange={(event) => onSettingsChange({ ribCount: Number(event.target.value) })}
        />
        <b>{settings.ribCount}</b>
      </label>

      <div className="mini-heading">
        <Waves size={16} />
        <span>圆弧设计</span>
      </div>

      <div className="range-grid">
        <label className="field">
          <span>外圆弧半径</span>
          <input
            type="range"
            aria-label="外圆弧半径"
            min="410"
            max="610"
            value={settings.arc.outerRadius}
            onInput={(event) => updateArc({ outerRadius: Number(event.currentTarget.value) })}
            onChange={(event) => updateArc({ outerRadius: Number(event.target.value) })}
          />
          <b>{settings.arc.outerRadius}</b>
        </label>

        <label className="field">
          <span>内圆弧半径</span>
          <input
            type="range"
            aria-label="内圆弧半径"
            min="70"
            max="190"
            value={settings.arc.innerRadius}
            onInput={(event) => updateArc({ innerRadius: Number(event.currentTarget.value) })}
            onChange={(event) => updateArc({ innerRadius: Number(event.target.value) })}
          />
          <b>{settings.arc.innerRadius}</b>
        </label>

        <label className="field">
          <span>圆心高度</span>
          <input
            type="range"
            aria-label="圆心高度"
            min="520"
            max="640"
            value={settings.arc.centerY}
            onInput={(event) => updateArc({ centerY: Number(event.currentTarget.value) })}
            onChange={(event) => updateArc({ centerY: Number(event.target.value) })}
          />
          <b>{settings.arc.centerY}</b>
        </label>
      </div>
      <p className="field-note">半径越小圆弧越弯；内外圆弧使用同一个圆心，边线会保持共线。</p>

      <div className="swatch-grid">
        <label className="color-field">
          <span>外框</span>
          <input
            type="color"
            value={settings.frameColor}
            onChange={(event) => onSettingsChange({ frameColor: event.target.value })}
          />
        </label>
        <label className="color-field">
          <span>扇骨</span>
          <input
            type="color"
            value={settings.ribColor}
            onChange={(event) => onSettingsChange({ ribColor: event.target.value })}
          />
        </label>
        <label className="color-field">
          <span>内衬</span>
          <input
            type="color"
            value={settings.guardColor}
            onChange={(event) => onSettingsChange({ guardColor: event.target.value })}
          />
        </label>
      </div>

      <label className="field">
        <span>纸面质感</span>
        <select
          value={settings.finish}
          onChange={(event) => onSettingsChange({ finish: event.target.value as FanFinish })}
        >
          {finishOptions.map((finish) => (
            <option key={finish.value} value={finish.value}>
              {finish.label}
            </option>
          ))}
        </select>
      </label>

      <label className="check-field">
        <input
          type="checkbox"
          checked={settings.showMeasurements}
          onChange={(event) => onSettingsChange({ showMeasurements: event.target.checked })}
        />
        <Ruler size={16} />
        显示尺寸标记
      </label>
    </ControlSection>
  )
}
