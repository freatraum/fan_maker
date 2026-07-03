import { FanCanvas } from './components/canvas/FanCanvas'
import { ExportPanel } from './components/controls/ExportPanel'
import { LayoutControls } from './components/controls/LayoutControls'
import { SegmentEditor } from './components/controls/SegmentEditor'
import { StyleControls } from './components/controls/StyleControls'
import { TextControls } from './components/controls/TextControls'
import { ProjectHeader } from './components/layout/ProjectHeader'
import { WorkspaceHeader } from './components/layout/WorkspaceHeader'
import { useFanDesigner } from './hooks/useFanDesigner'

function App() {
  const designer = useFanDesigner()

  return (
    <main className="app-shell">
      <aside className="sidebar sidebar-left" aria-label="扇子布局设置">
        <ProjectHeader title={designer.design.title} onTitleChange={designer.updateTitle} />
        <LayoutControls
          settings={designer.design.settings}
          onSettingsChange={designer.updateSettings}
          onApplyPalette={designer.applyPalette}
          onReset={designer.resetDesign}
        />
        <StyleControls
          settings={designer.design.settings}
          onSettingsChange={designer.updateSettings}
        />
      </aside>

      <section className="workspace" aria-label="扇子预览画布">
        <WorkspaceHeader design={designer.design} selectedSegment={designer.selectedSegment} />
        <FanCanvas
          design={designer.design}
          selectedSegmentId={designer.selectedSegmentId}
          onSelectSegment={designer.setSelectedSegmentId}
        />
      </section>

      <aside className="sidebar sidebar-right" aria-label="扇子图案设置">
        <SegmentEditor
          segments={designer.design.segments}
          selectedSegment={designer.selectedSegment}
          selectedSegmentId={designer.selectedSegmentId}
          onSelectSegment={designer.setSelectedSegmentId}
          onUpdateSegment={designer.updateSegment}
          onAddSegment={designer.addSegment}
          onRemoveSegment={designer.removeSegment}
        />
        <TextControls text={designer.design.text} onTextChange={designer.updateText} />
        <ExportPanel design={designer.design} />
      </aside>
    </main>
  )
}

export default App
