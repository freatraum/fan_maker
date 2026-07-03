import { Download, MousePointer2 } from 'lucide-react'
import type { FanDesign, FanSegment } from '../../types/fan'

interface WorkspaceHeaderProps {
  design: FanDesign
  selectedSegment: FanSegment
}

export function WorkspaceHeader({ design, selectedSegment }: WorkspaceHeaderProps) {
  return (
    <div className="workspace-header">
      <div>
        <p>当前分区</p>
        <h1>{selectedSegment.name}</h1>
      </div>
      <div className="workspace-meta">
        <span>
          <MousePointer2 size={15} />
          点击扇面切换分区
        </span>
        <span>
          <Download size={15} />
          {design.segments.length} 个分区 · {design.settings.layout}
        </span>
      </div>
    </div>
  )
}
