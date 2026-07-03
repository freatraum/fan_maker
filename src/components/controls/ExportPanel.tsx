import { useState } from 'react'
import { Code2, FileJson, ImageDown } from 'lucide-react'
import type { ExportContentMode, ExportFileType, FanDesign } from '../../types/fan'
import { ControlSection } from './ControlSection'
import { ExportPreviewDialog } from './ExportPreviewDialog'

interface ExportPanelProps {
  design: FanDesign
}

export function ExportPanel({ design }: ExportPanelProps) {
  const [contentMode, setContentMode] = useState<ExportContentMode>('artwork')
  const [previewFormat, setPreviewFormat] = useState<ExportFileType | null>(null)

  return (
    <ControlSection title="导出" description="保存为图片、SVG 或可继续编辑的设计稿" icon={ImageDown}>
      <div className="export-content-switch" aria-label="导出内容">
        <button
          type="button"
          className={contentMode === 'artwork' ? 'is-active' : ''}
          onClick={() => setContentMode('artwork')}
        >
          只导出图片
        </button>
        <button
          type="button"
          className={contentMode === 'full' ? 'is-active' : ''}
          onClick={() => setContentMode('full')}
        >
          扇子一起
        </button>
      </div>

      <div className="export-grid">
        <button type="button" onClick={() => setPreviewFormat('png')}>
          <ImageDown size={17} />
          预览 PNG
        </button>
        <button type="button" onClick={() => setPreviewFormat('svg')}>
          <Code2 size={17} />
          预览 SVG
        </button>
        <button type="button" onClick={() => setPreviewFormat('json')}>
          <FileJson size={17} />
          预览 JSON
        </button>
      </div>

      {previewFormat && (
        <ExportPreviewDialog
          design={design}
          contentMode={contentMode}
          format={previewFormat}
          onContentModeChange={setContentMode}
          onClose={() => setPreviewFormat(null)}
        />
      )}
    </ControlSection>
  )
}
