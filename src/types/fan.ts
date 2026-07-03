export type FanLayoutMode = 'radial' | 'poster' | 'mosaic' | 'ribbon'

export type FanPattern =
  | 'curtain'
  | 'floral'
  | 'stars'
  | 'waves'
  | 'mascot'
  | 'plain'

export type FanFinish = 'matte' | 'silk' | 'bamboo'

export type ExportContentMode = 'artwork' | 'full'

export type ExportFileType = 'png' | 'svg' | 'json'

export interface FanSegmentImage {
  src: string
  enabled: boolean
  offsetX: number
  offsetY: number
  scale: number
  rotation: number
  opacity: number
}

export interface FanSegment {
  id: string
  name: string
  fill: string
  accent: string
  pattern: FanPattern
  label: string
  image: FanSegmentImage
}

export interface FanTextSettings {
  headline: string
  subline: string
  sideLabel: string
  maker: string
}

export interface FanArcSettings {
  outerRadius: number
  innerRadius: number
  centerY: number
}

export interface FanSettings {
  layout: FanLayoutMode
  sizeLabel: string
  ribCount: number
  arc: FanArcSettings
  frameColor: string
  ribColor: string
  guardColor: string
  finish: FanFinish
  showMeasurements: boolean
}

export interface FanDesign {
  schemaVersion: number
  title: string
  settings: FanSettings
  text: FanTextSettings
  segments: FanSegment[]
}

export interface LayoutCell {
  id: string
  index: number
  segmentId: string
  path: string
  centerX: number
  centerY: number
  startAngle: number
  endAngle: number
  radiusMid: number
}
