import { useMemo } from 'react';
import { useEditorStore } from '../store/editorStore';

export const RightSidebar = () => {
  const { elements, selectedId, updateElement, toggleGrid } = useEditorStore();
  const selected = useMemo(() => elements.find((el) => el.id === selectedId), [elements, selectedId]);

  if (!selected) {
    return (
      <aside className="w-72 border-l bg-white p-3">
        <h2 className="text-sm font-semibold">Propriedades</h2>
        <p className="mt-2 text-xs text-slate-500">Selecione um elemento para editar tamanho, posição, rotação, opacidade, cor e texto.</p>
        <button className="btn mt-4" onClick={toggleGrid}>Ativar/Desativar grid</button>
      </aside>
    );
  }

  const setNum = (key: 'x' | 'y' | 'width' | 'height' | 'rotation' | 'opacity' | 'fontSize' | 'curve', value: string) => {
    updateElement(selected.id, { [key]: Number(value) } as never);
  };

  return (
    <aside className="w-72 space-y-3 border-l bg-white p-3 text-sm">
      <h2 className="font-semibold">Propriedades: {selected.name}</h2>
      <label className="block">X<input className="input" value={selected.x} onChange={(e) => setNum('x', e.target.value)} /></label>
      <label className="block">Y<input className="input" value={selected.y} onChange={(e) => setNum('y', e.target.value)} /></label>
      <label className="block">Largura<input className="input" value={selected.width} onChange={(e) => setNum('width', e.target.value)} /></label>
      <label className="block">Altura<input className="input" value={selected.height} onChange={(e) => setNum('height', e.target.value)} /></label>
      <label className="block">Rotação<input className="input" value={selected.rotation} onChange={(e) => setNum('rotation', e.target.value)} /></label>
      <label className="block">Opacidade<input className="input" type="number" step="0.1" min="0" max="1" value={selected.opacity} onChange={(e) => setNum('opacity', e.target.value)} /></label>
      <label className="block">Cor<input className="h-9 w-full" type="color" value={selected.fill} onChange={(e) => updateElement(selected.id, { fill: e.target.value })} /></label>
      {(selected.type === 'text' || selected.type === 'sticker') && (
        <>
          <label className="block">Texto<input className="input" value={selected.text} onChange={(e) => updateElement(selected.id, { text: e.target.value })} /></label>
          <label className="block">Fonte<input className="input" value={selected.fontFamily} onChange={(e) => updateElement(selected.id, { fontFamily: e.target.value })} /></label>
          <label className="block">Tamanho fonte<input className="input" value={selected.fontSize} onChange={(e) => setNum('fontSize', e.target.value)} /></label>
        </>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button className="btn" onClick={() => updateElement(selected.id, { flipX: !selected.flipX })}>Flip H</button>
        <button className="btn" onClick={() => updateElement(selected.id, { flipY: !selected.flipY })}>Flip V</button>
        <button className="btn" onClick={() => updateElement(selected.id, { brightness: (selected.brightness ?? 0) + 0.1 })}>Brilho +</button>
        <button className="btn" onClick={() => updateElement(selected.id, { contrast: (selected.contrast ?? 0) + 0.1 })}>Contraste +</button>
        <button className="btn" onClick={() => updateElement(selected.id, { saturation: (selected.saturation ?? 0) + 0.1 })}>Saturação +</button>
        <button className="btn" onClick={() => updateElement(selected.id, { blur: (selected.blur ?? 0) + 0.5 })}>Blur +</button>
      </div>

      <button className="btn w-full" onClick={() => alert('Removedor de fundo: integre remove.bg API ou U²-Net WebAssembly neste ponto.')}>Remover fundo</button>
    </aside>
  );
};
