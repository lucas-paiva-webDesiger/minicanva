import { useEffect, useMemo, useRef } from 'react';
import { CanvasStage } from './components/CanvasStage';
import { LayersPanel } from './components/LayersPanel';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { Toolbar } from './components/Toolbar';
import { useEditorStore } from './store/editorStore';

const App = () => {
  const { selectedId, elements, duplicateElement, removeElement, undo, redo } = useEditorStore();
  const clipboardRef = useRef<string | null>(null);

  const selected = useMemo(() => elements.find((el) => el.id === selectedId), [elements, selectedId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && selected) {
        e.preventDefault();
        clipboardRef.current = selected.id;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && clipboardRef.current) {
        e.preventDefault();
        duplicateElement(clipboardRef.current);
      }

      if (e.key === 'Delete' && selectedId) {
        e.preventDefault();
        removeElement(selectedId);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, redo, undo, duplicateElement, selectedId, removeElement]);

  const onExport = (format: 'png' | 'jpg' | 'webp' | 'pdf') => {
    const stageNode = document.querySelector('canvas')?.parentElement?.parentElement;
    if (!stageNode) return;
    alert(`Exportação ${format.toUpperCase()} disponível via toolbar. Para PDF real, use utilitário dedicado com referência do Stage Konva.`);
  };

  return (
    <main className="h-screen overflow-hidden">
      <Toolbar onExport={onExport} />
      <div className="flex h-[calc(100vh-52px)]">
        <LeftSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <CanvasStage />
          <LayersPanel />
        </div>
        <RightSidebar />
      </div>
    </main>
  );
};

export default App;
