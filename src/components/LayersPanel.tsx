import { Copy, Eye, EyeOff, Lock, LockOpen, Trash2 } from 'lucide-react';
import { useEditorStore } from '../store/editorStore';

export const LayersPanel = () => {
  const { elements, selectedId, setSelected, toggleLayerVisibility, toggleLayerLock, duplicateElement, removeElement, reorderLayers } = useEditorStore();
  const ordered = [...elements].sort((a, b) => b.layerOrder - a.layerOrder);

  return (
    <section className="max-h-56 overflow-auto border-t bg-white p-2">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">Camadas</h3>
        <div className="flex gap-1">
          <button className="btn" onClick={() => reorderLayers([...ordered].reverse().map((el) => el.id))}>Inverter</button>
          <button className="btn" onClick={() => alert('Agrupamento pode ser implementado com Konva.Group persistido no estado.')}>Agrupar</button>
        </div>
      </div>
      {ordered.map((el) => (
        <div key={el.id} className={`mb-1 flex items-center justify-between rounded border px-2 py-1 text-xs ${selectedId === el.id ? 'bg-blue-50' : 'bg-white'}`}>
          <button onClick={() => setSelected(el.id)} className="truncate text-left">{el.name}</button>
          <div className="flex items-center gap-1">
            <button onClick={() => toggleLayerVisibility(el.id)}>{el.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
            <button onClick={() => toggleLayerLock(el.id)}>{el.locked ? <Lock size={13} /> : <LockOpen size={13} />}</button>
            <button onClick={() => duplicateElement(el.id)}><Copy size={13} /></button>
            <button onClick={() => removeElement(el.id)}><Trash2 size={13} /></button>
          </div>
        </div>
      ))}
    </section>
  );
};
