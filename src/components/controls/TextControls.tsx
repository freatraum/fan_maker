import { Type } from 'lucide-react'
import type { FanTextSettings } from '../../types/fan'
import { ControlSection } from './ControlSection'

interface TextControlsProps {
  text: FanTextSettings
  onTextChange: (patch: Partial<FanTextSettings>) => void
}

export function TextControls({ text, onTextChange }: TextControlsProps) {
  return (
    <ControlSection title="文字排版" description="设置主标题、侧边字和落款" icon={Type}>
      <label className="field">
        <span>主标题</span>
        <input
          value={text.headline}
          onChange={(event) => onTextChange({ headline: event.target.value })}
          maxLength={26}
        />
      </label>

      <label className="field">
        <span>副标题</span>
        <input
          value={text.subline}
          onChange={(event) => onTextChange({ subline: event.target.value })}
          maxLength={32}
        />
      </label>

      <label className="field">
        <span>侧边字</span>
        <input
          value={text.sideLabel}
          onChange={(event) => onTextChange({ sideLabel: event.target.value })}
          maxLength={18}
        />
      </label>

      <label className="field">
        <span>落款</span>
        <input
          value={text.maker}
          onChange={(event) => onTextChange({ maker: event.target.value })}
          maxLength={18}
        />
      </label>
    </ControlSection>
  )
}
