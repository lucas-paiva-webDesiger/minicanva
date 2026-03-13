import { ImagePlus, Type, Shapes, LayoutTemplate, Grid2X2, PaintBucket, Sparkles } from 'lucide-react';
import { templates } from '../data/templates';
import { useEditorStore } from '../store/editorStore';

export const LeftSidebar = () => {
  const { addElement, setTemplate } = useEditorStore();

  const uploadImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => addElement({ type: 'image', name: file.name, imageSrc: String(reader.result), width: 320, height: 240 });
      reader.readAsDataURL(file);
    };
    input.click();
  };

  return (
    <aside className="w-64 border-r bg-slate-50 p-3">
      <div className="space-y-2">
        <h2 className="mb-2 text-sm font-semibold">Ferramentas</h2>
        <button className="tool" onClick={() => setTemplate('instagramPost')}><LayoutTemplate size={16} /> Template Post</button>
        <button className="tool" onClick={() => setTemplate('youtubeThumb')}><LayoutTemplate size={16} /> Thumbnail YouTube</button>
        <button className="tool" onClick={() => setTemplate('instagramStory')}><LayoutTemplate size={16} /> Story Instagram</button>
        <button className="tool" onClick={uploadImage}><ImagePlus size={16} /> Upload</button>
        <button className="tool" onClick={() => addElement({ type: 'text', text: 'Título' })}><Type size={16} /> Texto</button>
        <button className="tool" onClick={() => addElement({ type: 'rect', fill: '#f97316' })}><Shapes size={16} /> Forma</button>
        <button className="tool" onClick={() => addElement({ type: 'line', height: 4, fill: '#334155' })}><PaintBucket size={16} /> Linha</button>
        <button className="tool" onClick={() => addElement({ type: 'arrow', width: 220, height: 120 })}><Sparkles size={16} /> Seta</button>
        <button className="tool" onClick={() => addElement({ type: 'sticker', text: '🔥', fontSize: 80, width: 100, height: 100 })}><Grid2X2 size={16} /> Sticker</button>
      </div>

      <div className="mt-5 space-y-2">
        <h3 className="text-sm font-semibold">Colagens</h3>
        <button className="tool" onClick={() => {
          addElement({ type: 'rect', x: 80, y: 80, width: 250, height: 250, fill: '#dbeafe' });
          addElement({ type: 'rect', x: 340, y: 80, width: 250, height: 250, fill: '#bfdbfe' });
          addElement({ type: 'rect', x: 80, y: 340, width: 510, height: 250, fill: '#93c5fd' });
        }}>Grid automático</button>
      </div>

      <div className="mt-5">
        <h3 className="mb-2 text-sm font-semibold">Templates disponíveis</h3>
        <ul className="space-y-1 text-xs text-slate-600">
          {Object.keys(templates).map((key) => <li key={key}>• {key}</li>)}
        </ul>
      </div>
    </aside>
  );
};
