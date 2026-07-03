import type { FanTextSettings } from '../../types/fan'

interface TextLayerProps {
  text: FanTextSettings
  showMeasurements: boolean
  sizeLabel: string
}

export function TextLayer({ text, showMeasurements, sizeLabel }: TextLayerProps) {
  return (
    <g pointerEvents="none">
      {showMeasurements && (
        <text x="94" y="92" fontFamily="Georgia, serif" fontSize="68" fill="#121212">
          {sizeLabel}
        </text>
      )}
      <text
        x="500"
        y="112"
        textAnchor="middle"
        fontFamily="Impact, Haettenschweiler, sans-serif"
        fontSize="62"
        fill="#f5c95f"
        stroke="#64161b"
        strokeWidth="4"
      >
        {text.headline}
      </text>
      <text
        x="500"
        y="155"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="18"
        fontWeight="700"
        fill="#fff8dd"
      >
        {text.subline}
      </text>
      <text
        x="800"
        y="330"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="42"
        fill="#ffffff"
        transform="rotate(88 800 330)"
      >
        {text.sideLabel}
      </text>
      <text x="246" y="520" fontFamily="Georgia, serif" fontSize="24" fill="#5d2b22">
        {text.maker}
      </text>
    </g>
  )
}
