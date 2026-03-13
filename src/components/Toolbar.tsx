import { Download, FilePlus2, FolderOpen, Save, Undo2, Redo2, ZoomIn, ZoomOut } from 'lucide-react';
import { useEditorStore } from '../store/editorStore';

interface ToolbarProps {
  onExport: (format: 'png' | 'jpg' | 'webp' | 'pdf') => void;
}

export const Toolbar = ({ onExport }: ToolbarProps) => {
  const { undo, redo, setZoom, zoom, saveProject, loadProject } = useEditorStore();

  const downloadProject = () => {
    const content = saveProject();
    const blob = new Blob([content], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `project-${Date.now()}.design`;
    a.click();
  };

  const openProject = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.design,.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      loadProject(await file.text());
    };
    input.click();
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-3 py-2 shadow-sm">
      <div className="flex items-center gap-2">
        <button className="btn" title="Novo projeto" onClick={() => window.location.reload()}><FilePlus2 size={16} /></button>
        <button className="btn" title="Abrir projeto" onClick={openProject}><FolderOpen size={16} /></button>
        <button className="btn" title="Salvar projeto" onClick={downloadProject}><Save size={16} /></button>
      </div>

      <div className="flex items-center gap-2">
        <button className="btn" onClick={undo}><Undo2 size={16} /></button>
        <button className="btn" onClick={redo}><Redo2 size={16} /></button>
        <button className="btn" onClick={() => setZoom(zoom - 0.1)}><ZoomOut size={16} /></button>
        <span className="text-xs font-medium">{Math.round(zoom * 100)}%</span>
        <button className="btn" onClick={() => setZoom(zoom + 0.1)}><ZoomIn size={16} /></button>
      </div>

      <div className="flex items-center gap-2">
        <button className="btn" onClick={() => onExport('png')}><Download size={16} /> PNG</button>
        <button className="btn" onClick={() => onExport('jpg')}>JPG</button>
        <button className="btn" onClick={() => onExport('webp')}>WEBP</button>
        <button className="btn" onClick={() => onExport('pdf')}>PDF</button>
      </div>
    </header>
  );
};
