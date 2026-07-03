import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface ControlSectionProps {
  title: string
  description?: string
  icon: LucideIcon
  children: ReactNode
}

export function ControlSection({ title, description, icon: Icon, children }: ControlSectionProps) {
  return (
    <section className="control-section">
      <div className="section-heading">
        <Icon size={18} strokeWidth={2.2} />
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}
