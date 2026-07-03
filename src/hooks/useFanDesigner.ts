import { useEffect, useMemo, useState } from 'react'
import { palettePresets } from '../data/options'
import { initialDesign } from '../data/initialDesign'
import type {
  FanDesign,
  FanSegment,
  FanSettings,
  FanTextSettings,
} from '../types/fan'

const createSegmentId = () => `seg-${Math.random().toString(16).slice(2, 9)}`
const designSchemaVersion = initialDesign.schemaVersion

function nextSegment(index: number): FanSegment {
  const palette = palettePresets[index % palettePresets.length]

  return {
    id: createSegmentId(),
    name: `自定义分区 ${index + 1}`,
    fill: palette[index % palette.length],
    accent: palette[(index + 2) % palette.length],
    pattern: 'plain',
    label: '',
    image: {
      src: '',
      enabled: false,
      offsetX: 0,
      offsetY: 0,
      scale: 1,
      rotation: 0,
      opacity: 0.88,
    },
  }
}

export function useFanDesigner() {
  const [design, setDesign] = useState<FanDesign>(initialDesign)
  const [selectedSegmentId, setSelectedSegmentId] = useState(initialDesign.segments[0].id)

  useEffect(() => {
    setDesign((current) => {
      return current.schemaVersion === designSchemaVersion ? current : initialDesign
    })
  }, [])

  const selectedSegment = useMemo(
    () => design.segments.find((segment) => segment.id === selectedSegmentId) ?? design.segments[0],
    [design.segments, selectedSegmentId],
  )

  const updateSettings = (patch: Partial<FanSettings>) => {
    setDesign((current) => ({
      ...current,
      settings: {
        ...current.settings,
        ...patch,
      },
    }))
  }

  const updateTitle = (title: string) => {
    setDesign((current) => ({
      ...current,
      title,
    }))
  }

  const updateText = (patch: Partial<FanTextSettings>) => {
    setDesign((current) => ({
      ...current,
      text: {
        ...current.text,
        ...patch,
      },
    }))
  }

  const updateSegment = (id: string, patch: Partial<FanSegment>) => {
    setDesign((current) => ({
      ...current,
      segments: current.segments.map((segment) =>
        segment.id === id ? { ...segment, ...patch } : segment,
      ),
    }))
  }

  const addSegment = () => {
    const segment = nextSegment(design.segments.length)

    setDesign((current) => {
      return {
        ...current,
        segments: [...current.segments, segment],
      }
    })
    setSelectedSegmentId(segment.id)
  }

  const removeSegment = (id: string) => {
    if (design.segments.length <= 3) {
      return
    }

    const nextSegments = design.segments.filter((segment) => segment.id !== id)

    setDesign((current) => {
      return {
        ...current,
        segments: current.segments.filter((segment) => segment.id !== id),
      }
    })

    if (selectedSegmentId === id) {
      setSelectedSegmentId(nextSegments[0].id)
    }
  }

  const applyPalette = (colors: string[]) => {
    setDesign((current) => ({
      ...current,
      segments: current.segments.map((segment, index) => ({
        ...segment,
        fill: colors[index % colors.length],
        accent: colors[(index + 2) % colors.length],
      })),
    }))
  }

  const resetDesign = () => {
    setDesign(initialDesign)
    setSelectedSegmentId(initialDesign.segments[0].id)
  }

  return {
    design,
    selectedSegment,
    selectedSegmentId,
    updateTitle,
    setSelectedSegmentId,
    updateSettings,
    updateText,
    updateSegment,
    addSegment,
    removeSegment,
    applyPalette,
    resetDesign,
  }
}
