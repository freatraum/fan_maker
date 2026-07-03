import type { ExportContentMode, FanDesign } from '../types/fan'

interface PngExportOptions {
  background?: string
}

interface JsonExportOptions {
  contentMode: ExportContentMode
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')

  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

function getSvgMarkup(svg: SVGSVGElement) {
  const clone = svg.cloneNode(true) as SVGSVGElement

  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', '2000')
  clone.setAttribute('height', '1300')

  return new XMLSerializer().serializeToString(clone)
}

export function exportSvg(svg: SVGSVGElement | null, filename: string) {
  if (!svg) {
    return
  }

  downloadBlob(new Blob([getSvgMarkup(svg)], { type: 'image/svg+xml;charset=utf-8' }), filename)
}

export async function exportPng(
  svg: SVGSVGElement | null,
  filename: string,
  options: PngExportOptions = {},
) {
  if (!svg) {
    return
  }

  let url = ''

  try {
    const markup = getSvgMarkup(svg)
    const image = new Image()
    const svgBlob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' })
    url = URL.createObjectURL(svgBlob)

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = reject
      image.src = url
    })

    const canvas = document.createElement('canvas')
    const width = 2000
    const height = 1300
    const context = canvas.getContext('2d')

    canvas.width = width
    canvas.height = height

    if (!context) {
      return
    }

    if (options.background) {
      context.fillStyle = options.background
      context.fillRect(0, 0, width, height)
    }

    context.drawImage(image, 0, 0, width, height)
    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, filename)
      }
    }, 'image/png')
  } catch {
    window.alert('PNG 导出失败：请改用本地上传图片，或确认外链图片允许跨域访问。')
  } finally {
    if (url) {
      URL.revokeObjectURL(url)
    }
  }
}

export function exportDesignJson(
  design: FanDesign,
  filename: string,
  options: JsonExportOptions,
) {
  const payload = {
    schema: 'fan-maker-design.v2',
    exportedAt: new Date().toISOString(),
    exportOptions: options,
    design,
  }

  downloadBlob(
    new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }),
    filename,
  )
}
