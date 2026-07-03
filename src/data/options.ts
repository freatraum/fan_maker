import type { FanFinish, FanLayoutMode, FanPattern } from '../types/fan'

export const layoutOptions: Array<{
  value: FanLayoutMode
  label: string
  description: string
}> = [
  {
    value: 'radial',
    label: '扇形拼接',
    description: '按扇骨方向分片，适合左右主题拼接',
  },
  {
    value: 'poster',
    label: '海报拼接',
    description: '纵向分区，适合舞台、品牌和人物海报',
  },
  {
    value: 'mosaic',
    label: '格纹拼接',
    description: '小块重复，适合周边图案和花纹测试',
  },
  {
    value: 'ribbon',
    label: '同心拼接',
    description: '沿弧线分层，适合纹样、文字带和渐变感',
  },
]

export const patternOptions: Array<{ value: FanPattern; label: string }> = [
  { value: 'plain', label: '无图案' },
  { value: 'curtain', label: '竖向纹理' },
  { value: 'floral', label: '细网格' },
  { value: 'stars', label: '圆点纹理' },
  { value: 'waves', label: '波纹线条' },
  { value: 'mascot', label: '纸面斜纹' },
]

export const finishOptions: Array<{ value: FanFinish; label: string }> = [
  { value: 'matte', label: '哑光纸面' },
  { value: 'silk', label: '丝绸纹理' },
  { value: 'bamboo', label: '竹骨纸纹' },
]

export const palettePresets = [
  ['#ee6a52', '#d7263d', '#163f8f', '#f6c65b', '#46c3ad'],
  ['#f7a072', '#2f6690', '#3a7d44', '#f4d35e', '#111827'],
  ['#fff1c9', '#e76f51', '#264653', '#2a9d8f', '#f4a261'],
  ['#f8f4e3', '#3d405b', '#81b29a', '#e07a5f', '#f2cc8f'],
]
