import type { FanArcSettings, FanDesign, FanLayoutMode, LayoutCell } from '../types/fan'

export const fanViewBox = {
  width: 1000,
  height: 650,
  centerX: 500,
}

export const defaultFanArc: FanArcSettings = {
  centerY: 585,
  innerRadius: 118,
  outerRadius: 525,
}

const fanOpenAngle = 136

export interface FanGeometry extends FanArcSettings {
  width: number
  height: number
  centerX: number
  openAngle: number
  startAngle: number
  endAngle: number
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function getFanGeometry(arc: Partial<FanArcSettings> = {}): FanGeometry {
  const outerRadius = clamp(arc.outerRadius ?? defaultFanArc.outerRadius, 410, 610)
  const innerRadius = clamp(arc.innerRadius ?? defaultFanArc.innerRadius, 70, 190)
  const centerY = clamp(arc.centerY ?? defaultFanArc.centerY, 520, 640)

  return {
    width: fanViewBox.width,
    height: fanViewBox.height,
    centerX: fanViewBox.centerX,
    centerY,
    innerRadius: Math.min(innerRadius, outerRadius - 220),
    outerRadius,
    openAngle: fanOpenAngle,
    startAngle: 270 - fanOpenAngle / 2,
    endAngle: 270 + fanOpenAngle / 2,
  }
}

export function polarToCartesian(radius: number, angle: number, geometry = getFanGeometry()) {
  const radians = (angle * Math.PI) / 180

  return {
    x: geometry.centerX + radius * Math.cos(radians),
    y: geometry.centerY + radius * Math.sin(radians),
  }
}

export function describeArcPath(
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
  geometry = getFanGeometry(),
) {
  const outerStart = polarToCartesian(outerRadius, startAngle, geometry)
  const outerEnd = polarToCartesian(outerRadius, endAngle, geometry)
  const innerEnd = polarToCartesian(innerRadius, endAngle, geometry)
  const innerStart = polarToCartesian(innerRadius, startAngle, geometry)
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    `L ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

export function fanOutlinePath(geometry = getFanGeometry()) {
  return describeArcPath(
    geometry.innerRadius,
    geometry.outerRadius,
    geometry.startAngle,
    geometry.endAngle,
    geometry,
  )
}

export function getCellCenter(
  innerRadius: number,
  outerRadius: number,
  start: number,
  end: number,
  geometry = getFanGeometry(),
) {
  const middleAngle = (start + end) / 2
  const middleRadius = (innerRadius + outerRadius) / 2
  const point = polarToCartesian(middleRadius, middleAngle, geometry)

  return {
    x: point.x,
    y: point.y,
    angle: middleAngle,
    radius: middleRadius,
  }
}

function radialCells(design: FanDesign, geometry: FanGeometry): LayoutCell[] {
  const total = design.segments.length
  const span = geometry.endAngle - geometry.startAngle

  return design.segments.map((segment, index) => {
    const start = geometry.startAngle + (span / total) * index
    const end = geometry.startAngle + (span / total) * (index + 1)
    const center = getCellCenter(geometry.innerRadius, geometry.outerRadius, start, end, geometry)

    return {
      id: `radial-${segment.id}`,
      index,
      segmentId: segment.id,
      path: describeArcPath(geometry.innerRadius, geometry.outerRadius, start, end, geometry),
      centerX: center.x,
      centerY: center.y,
      startAngle: start,
      endAngle: end,
      radiusMid: center.radius,
    }
  })
}

function posterCells(design: FanDesign, geometry: FanGeometry): LayoutCell[] {
  const total = Math.max(3, design.segments.length)
  const panelWidth = fanViewBox.width / total

  return Array.from({ length: total }, (_, index) => {
    const segment = design.segments[index % design.segments.length]
    const x = index * panelWidth
    const skew = index % 2 === 0 ? 36 : -18

    return {
      id: `poster-${index}`,
      index,
      segmentId: segment.id,
      path: [
        `M ${x - 4} 0`,
        `L ${x + panelWidth + 4} 0`,
        `L ${x + panelWidth - skew} ${fanViewBox.height}`,
        `L ${x + skew} ${fanViewBox.height}`,
        'Z',
      ].join(' '),
      centerX: x + panelWidth / 2,
      centerY: fanViewBox.height / 2,
      startAngle: geometry.startAngle,
      endAngle: geometry.endAngle,
      radiusMid: geometry.outerRadius * 0.64,
    }
  })
}

function mosaicCells(design: FanDesign, geometry: FanGeometry): LayoutCell[] {
  const columns = Math.max(5, design.segments.length + 1)
  const rows = 3
  const cellWidth = fanViewBox.width / columns
  const cellHeight = 455 / rows
  const cells: LayoutCell[] = []

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column
      const segment = design.segments[index % design.segments.length]
      const x = column * cellWidth
      const y = 52 + row * cellHeight
      const inset = row % 2 === 0 ? 0 : cellWidth * 0.14

      cells.push({
        id: `mosaic-${row}-${column}`,
        index,
        segmentId: segment.id,
        path: [
          `M ${x + inset} ${y}`,
          `L ${x + cellWidth + inset} ${y}`,
          `L ${x + cellWidth - inset} ${y + cellHeight + 18}`,
          `L ${x - inset} ${y + cellHeight + 18}`,
          'Z',
        ].join(' '),
        centerX: x + cellWidth / 2,
        centerY: y + cellHeight / 2,
        startAngle: geometry.startAngle,
        endAngle: geometry.endAngle,
        radiusMid: geometry.innerRadius + row * 110,
      })
    }
  }

  return cells
}

function ribbonCells(design: FanDesign, geometry: FanGeometry): LayoutCell[] {
  const total = Math.max(4, design.segments.length)
  const band = (geometry.outerRadius - geometry.innerRadius) / total

  return Array.from({ length: total }, (_, index) => {
    const segment = design.segments[index % design.segments.length]
    const inner = geometry.innerRadius + index * band
    const outer = inner + band
    const center = getCellCenter(inner, outer, geometry.startAngle, geometry.endAngle, geometry)

    return {
      id: `ribbon-${index}`,
      index,
      segmentId: segment.id,
      path: describeArcPath(inner, outer, geometry.startAngle, geometry.endAngle, geometry),
      centerX: center.x,
      centerY: center.y,
      startAngle: geometry.startAngle,
      endAngle: geometry.endAngle,
      radiusMid: center.radius,
    }
  })
}

export function getLayoutCells(design: FanDesign, mode: FanLayoutMode = design.settings.layout) {
  const geometry = getFanGeometry(design.settings.arc)

  if (mode === 'poster') {
    return posterCells(design, geometry)
  }

  if (mode === 'mosaic') {
    return mosaicCells(design, geometry)
  }

  if (mode === 'ribbon') {
    return ribbonCells(design, geometry)
  }

  return radialCells(design, geometry)
}
