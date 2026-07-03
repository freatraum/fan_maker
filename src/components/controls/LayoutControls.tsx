import { Grid2X2, Layers3, PanelTop, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { layoutOptions, palettePresets } from '../../data/options'
import type { FanLayoutMode, FanSettings } from '../../types/fan'
import { ControlSection } from './ControlSection'

interface LayoutControlsProps {
  settings: FanSettings
  onSettingsChange: (patch: Partial<FanSettings>) => void
  onApplyPalette: (colors: string[]) => void
  onReset: () => void
}

const layoutIcons = {
  radial: SlidersHorizontal,
  poster: PanelTop,
  mosaic: Grid2X2,
  ribbon: Layers3,
}

export function LayoutControls({
  settings,
  onSettingsChange,
  onApplyPalette,
  onReset,
}: LayoutControlsProps) {
  return (
    <ControlSection
      title="拼接方式"
      description="切换扇形、海报、格纹和同心层布局"
      icon={SlidersHorizontal}
    >
      <div className="layout-grid">
        {layoutOptions.map((option) => {
          const Icon = layoutIcons[option.value]
          const active = option.value === settings.layout

          return (
            <button
              key={option.value}
              type="button"
              className={`layout-option ${active ? 'is-active' : ''}`}
              onClick={() => onSettingsChange({ layout: option.value as FanLayoutMode })}
            >
              <Icon size={18} />
              <span>{option.label}</span>
            </button>
          )
        })}
      </div>

      <div className="palette-row">
        {palettePresets.map((palette, index) => (
          <button
            key={palette.join('-')}
            type="button"
            className="palette-button"
            aria-label={`应用配色 ${index + 1}`}
            onClick={() => onApplyPalette(palette)}
          >
            {palette.map((color) => (
              <span key={color} style={{ background: color }} />
            ))}
          </button>
        ))}
      </div>

      <button type="button" className="secondary-action" onClick={onReset}>
        <RotateCcw size={16} />
        重置设计
      </button>
    </ControlSection>
  )
}
