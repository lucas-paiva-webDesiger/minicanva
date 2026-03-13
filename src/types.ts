export type ElementType = 'rect' | 'circle' | 'text' | 'image' | 'line' | 'arrow' | 'sticker';

export interface BaseElement {
  id: string;
  type: ElementType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  fill: string;
  layerOrder: number;
  flipX?: boolean;
  flipY?: boolean;
  imageSrc?: string;
  fontSize?: number;
  fontFamily?: string;
  text?: string;
  stroke?: string;
  strokeWidth?: number;
  curve?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
  blur?: number;
}

export interface ProjectData {
  width: number;
  height: number;
  background: string;
  zoom: number;
  layers: BaseElement[];
}
