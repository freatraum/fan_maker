import { PenLine } from 'lucide-react'

interface ProjectHeaderProps {
  title: string
  onTitleChange: (title: string) => void
}

export function ProjectHeader({ title, onTitleChange }: ProjectHeaderProps) {
  return (
    <header className="project-header">
      <div className="brand-mark">
        <PenLine size={20} />
      </div>
      <div className="project-title">
        <span>Fan Maker Studio</span>
        <input
          value={title}
          aria-label="设计名称"
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>
    </header>
  )
}
