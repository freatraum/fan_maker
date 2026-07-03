import { useMemo, useRef } from 'react'
import { Check, X } from 'lucide-react'
import { FanCanvas } from '../canvas/FanCanvas'
import type { ExportContentMode, ExportFileType, FanDesign } from '../../types/fan'
import { exportDesignJson, exportPng, exportSvg } from '../../utils/exportDesign'

interface ExportPreviewDialogProps {
  design: FanDesign
  contentMode: ExportContentMode
  format: ExportFileType
  onContentModeChange: (mode: ExportContentMode) => void
  onClose: () => void
}

const contentModeOptions: Array<{
  value: ExportContentMode
  label: string
  description: string
}> = [
  {
    value: 'artwork',
    label: '只导出图片',
    description: '不含背景、扇骨、外框、底座和选中状态',
  },
  {
    value: 'full',
    label: '扇子一起',
    description: '包含背景、扇骨、外框和完整扇子预览',
  },
]

const formatNames: Record<ExportFileType, string> = {
  png: 'PNG 图片',
  svg: 'SVG 设计稿',
  json: 'JSON 设计稿',
}

function getBasename(design: FanDesign, mode: ExportContentMode) {
  const title = design.title.toLowerCase().trim().replace(/\s+/g, '-')
  const modeSuffix = mode === 'artwork' ? 'artwork-only' : 'full-fan'

  return `${title || 'fan-design'}-${modeSuffix}`
}

export function ExportPreviewDialog({
  design,
  contentMode,
  format,
  onContentModeChange,
  onClose,
}: ExportPreviewDialogProps) {
  const previewRef = useRef<SVGSVGElement | null>(null)
  const basename = useMemo(() => getBasename(design, contentMode), [design, contentMode])

  const handleConfirm = async () => {
    if (format === 'png') {
      await exportPng(previewRef.current, `${basename}.png`, {
        background: contentMode === 'full' ? '#fffaf0' : undefined,
      })
    }

    if (format === 'svg') {
      exportSvg(previewRef.current, `${basename}.svg`)
    }

    if (format === 'json') {
      exportDesignJson(design, `${basename}.json`, { contentMode })
    }

    onClose()
  }

  return (
    <div className="export-preview-backdrop" role="presentation">
      <section className="export-preview-dialog" role="dialog" aria-modal="true" aria-label="导出预览">
        <header className="export-preview-header">
          <div>
            <p>导出预览</p>
            <h2>{formatNames[format]}</h2>
          </div>
          <button type="button" className="icon-action" aria-label="关闭导出预览" onClick={onClose}>
            <X size={17} />
          </button>
        </header>

        <div className="export-mode-switch">
          {contentModeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={contentMode === option.value ? 'is-active' : ''}
              onClick={() => onContentModeChange(option.value)}
            >
              <span>{option.label}</span>
              <small>{option.description}</small>
            </button>
          ))}
        </div>

        <div className="export-preview-visual">
          <FanCanvas
            ref={previewRef}
            design={design}
            selectedSegmentId=""
            onSelectSegment={() => undefined}
            exportMode={contentMode}
            showSelection={false}
          />
        </div>

        {format === 'json' && (
          <div className="json-preview">
            <b>JSON 会保存当前可编辑设计数据</b>
            <span>导出模式：{contentMode === 'artwork' ? '只导出图片' : '扇子一起'}</span>
          </div>
        )}

        <footer className="export-preview-footer">
          <button type="button" className="secondary-action" onClick={onClose}>
            取消
          </button>
          <button type="button" className="confirm-action" onClick={handleConfirm}>
            <Check size={17} />
            确认导出
          </button>
        </footer>
      </section>
    </div>
  )
}
