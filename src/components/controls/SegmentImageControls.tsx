import { FileImage, RotateCcw, Upload, X } from 'lucide-react'
import type { ChangeEvent } from 'react'
import type { FanSegment, FanSegmentImage } from '../../types/fan'

interface SegmentImageControlsProps {
  segment: FanSegment
  onUpdateImage: (patch: Partial<FanSegmentImage>) => void
}

const resetImageAdjustments = {
  offsetX: 0,
  offsetY: 0,
  scale: 1,
  rotation: 0,
  opacity: 0.88,
}

export function SegmentImageControls({ segment, onUpdateImage }: SegmentImageControlsProps) {
  const image = segment.image

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateImage({
          ...resetImageAdjustments,
          enabled: true,
          src: reader.result,
        })
      }
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  return (
    <div className="image-controls">
      <div className="mini-heading">
        <FileImage size={16} />
        <span>当前分区图片</span>
      </div>

      <label className="check-field">
        <input
          type="checkbox"
          checked={image.enabled}
          onChange={(event) => onUpdateImage({ enabled: event.target.checked })}
        />
        启用图片层
      </label>

      <label className="upload-card">
        <Upload size={17} />
        上传图片
        <input type="file" accept="image/*" onChange={handleUpload} />
      </label>

      <label className="field">
        <span>图片 URL</span>
        <input
          value={image.src.startsWith('data:') ? '已使用本地上传图片' : image.src}
          placeholder="https://example.com/image.png"
          onChange={(event) =>
            onUpdateImage({
              enabled: Boolean(event.target.value),
              src: event.target.value,
            })
          }
          disabled={image.src.startsWith('data:')}
        />
      </label>
      <p className="field-note">上传本地图片导出最稳定；外链图片需要图片服务器允许跨域。</p>

      <div className="inline-actions">
        <button
          type="button"
          className="secondary-action"
          onClick={() => onUpdateImage(resetImageAdjustments)}
        >
          <RotateCcw size={16} />
          复位图片
        </button>
        <button
          type="button"
          className="icon-action"
          title="清除图片"
          aria-label="清除图片"
          onClick={() => onUpdateImage({ ...resetImageAdjustments, enabled: false, src: '' })}
        >
          <X size={16} />
        </button>
      </div>

      <div className="range-grid">
        <label className="field">
          <span>横向</span>
          <input
            type="range"
            min="-220"
            max="220"
            value={image.offsetX}
            onChange={(event) => onUpdateImage({ offsetX: Number(event.target.value) })}
          />
          <b>{image.offsetX}</b>
        </label>
        <label className="field">
          <span>纵向</span>
          <input
            type="range"
            min="-220"
            max="220"
            value={image.offsetY}
            onChange={(event) => onUpdateImage({ offsetY: Number(event.target.value) })}
          />
          <b>{image.offsetY}</b>
        </label>
        <label className="field">
          <span>缩放</span>
          <input
            type="range"
            min="35"
            max="240"
            value={Math.round(image.scale * 100)}
            onChange={(event) => onUpdateImage({ scale: Number(event.target.value) / 100 })}
          />
          <b>{Math.round(image.scale * 100)}%</b>
        </label>
        <label className="field">
          <span>旋转</span>
          <input
            type="range"
            min="-180"
            max="180"
            value={image.rotation}
            onChange={(event) => onUpdateImage({ rotation: Number(event.target.value) })}
          />
          <b>{image.rotation}°</b>
        </label>
        <label className="field range-wide">
          <span>透明度</span>
          <input
            type="range"
            min="10"
            max="100"
            value={Math.round(image.opacity * 100)}
            onChange={(event) => onUpdateImage({ opacity: Number(event.target.value) / 100 })}
          />
          <b>{Math.round(image.opacity * 100)}%</b>
        </label>
      </div>
    </div>
  )
}
