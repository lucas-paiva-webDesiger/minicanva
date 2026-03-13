import { useEffect, useMemo, useRef } from 'react';
import { Arrow, Circle, Group, Image as KonvaImage, Layer, Line, Rect, Stage, Text, Transformer } from 'react-konva';
import useImage from 'use-image';
import { useEditorStore } from '../store/editorStore';
import type { BaseElement } from '../types';

const ElementNode = ({ element }: { element: BaseElement }) => {
  const { updateElement, setSelected, selectedId } = useEditorStore();
  const [image] = useImage(element.imageSrc ?? '');

  const commonProps = {
    x: element.x,
    y: element.y,
    rotation: element.rotation,
    opacity: element.opacity,
    draggable: !element.locked,
    visible: element.visible,
    scaleX: element.flipX ? -1 : 1,
    scaleY: element.flipY ? -1 : 1,
    onClick: () => setSelected(element.id),
    onTap: () => setSelected(element.id),
    onDragEnd: (e: any) => updateElement(element.id, { x: e.target.x(), y: e.target.y() }),
    onTransformEnd: (e: any) => {
      const node = e.target;
      const scaleX = node.scaleX();
      const scaleY = node.scaleY();
      node.scaleX(1);
      node.scaleY(1);
      updateElement(element.id, {
        x: node.x(),
        y: node.y(),
        rotation: node.rotation(),
        width: Math.max(5, node.width() * Math.abs(scaleX)),
        height: Math.max(5, node.height() * Math.abs(scaleY)),
      });
    },
  };

  if (element.type === 'text' || element.type === 'sticker') {
    return (
      <Text
        {...commonProps}
        text={element.text ?? 'Texto'}
        fontSize={element.fontSize ?? 40}
        fontFamily={element.fontFamily ?? 'Inter'}
        fill={element.fill}
        stroke={element.stroke}
        strokeWidth={element.strokeWidth}
      />
    );
  }

  if (element.type === 'circle') return <Circle {...commonProps} radius={element.width / 2} fill={element.fill} />;
  if (element.type === 'line') return <Line {...commonProps} points={[0, 0, element.width, 0]} stroke={element.fill} strokeWidth={element.height} />;
  if (element.type === 'arrow') return <Arrow {...commonProps} points={[0, 0, element.width, element.height]} fill={element.fill} stroke={element.fill} strokeWidth={2} />;
  if (element.type === 'image' && image) return <KonvaImage {...commonProps} image={image} width={element.width} height={element.height} />;

  return <Rect {...commonProps} width={element.width} height={element.height} fill={element.fill} cornerRadius={8} />;
};

export const CanvasStage = () => {
  const { width, height, background, elements, selectedId, setSelected, zoom, gridEnabled } = useEditorStore();
  const transformerRef = useRef<any>(null);
  const stageRef = useRef<any>(null);

  const sortedElements = useMemo(() => [...elements].sort((a, b) => a.layerOrder - b.layerOrder), [elements]);

  useEffect(() => {
    const stage = stageRef.current;
    const transformer = transformerRef.current;
    if (!stage || !transformer) return;

    if (!selectedId) {
      transformer.nodes([]);
      transformer.getLayer()?.batchDraw();
      return;
    }

    const selectedNode = stage.findOne(`.${selectedId}`);
    if (selectedNode) {
      transformer.nodes([selectedNode]);
      transformer.getLayer()?.batchDraw();
    }
  }, [selectedId, sortedElements]);

  return (
    <div className="flex-1 overflow-auto bg-slate-200 p-4" onDrop={(e) => e.preventDefault()} onDragOver={(e) => e.preventDefault()}>
      <Stage
        ref={stageRef}
        width={width * zoom}
        height={height * zoom}
        scale={{ x: zoom, y: zoom }}
        className="mx-auto rounded border bg-white shadow-xl"
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) setSelected(null);
        }}
      >
        <Layer>
          <Rect width={width} height={height} fill={background} listening={false} />
          {gridEnabled && Array.from({ length: Math.floor(width / 40) }).map((_, index) => <Line key={`v-${index}`} points={[index * 40, 0, index * 40, height]} stroke="#e2e8f0" strokeWidth={1} listening={false} />)}
          {gridEnabled && Array.from({ length: Math.floor(height / 40) }).map((_, index) => <Line key={`h-${index}`} points={[0, index * 40, width, index * 40]} stroke="#e2e8f0" strokeWidth={1} listening={false} />)}
        </Layer>

        <Layer>
          {sortedElements.map((element) => (
            <Group key={element.id} name={element.id}>
              <ElementNode element={element} />
            </Group>
          ))}
          <Transformer ref={transformerRef} rotateEnabled enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']} />
        </Layer>
      </Stage>
    </div>
  );
};
