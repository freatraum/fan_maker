import type { FanSegmentImage, LayoutCell } from '../../types/fan'

interface SegmentImageLayerProps {
  cell: LayoutCell
  image: FanSegmentImage
}

export function SegmentImageLayer({ cell, image }: SegmentImageLayerProps) {
  if (!image.enabled || !image.src) {
    return null
  }

  const baseSize = Math.max(240, Math.min(460, cell.radiusMid * 1.28))
  const width = baseSize * image.scale
  const height = width
  const x = cell.centerX - width / 2 + image.offsetX
  const y = cell.centerY - height / 2 + image.offsetY

  return (
    <image
      href={image.src}
      x={x}
      y={y}
      width={width}
      height={height}
      opacity={image.opacity}
      preserveAspectRatio="xMidYMid slice"
      transform={`rotate(${image.rotation} ${cell.centerX + image.offsetX} ${cell.centerY + image.offsetY})`}
    />
  )
}
