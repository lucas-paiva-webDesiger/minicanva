import { nanoid } from 'nanoid';
import { create } from 'zustand';
import { templates } from '../data/templates';
import type { BaseElement, ProjectData } from '../types';

interface EditorState {
  width: number;
  height: number;
  background: string;
  zoom: number;
  elements: BaseElement[];
  selectedId: string | null;
  history: ProjectData[];
  future: ProjectData[];
  gridEnabled: boolean;
  addElement: (partial?: Partial<BaseElement>) => void;
  updateElement: (id: string, updates: Partial<BaseElement>) => void;
  removeElement: (id: string) => void;
  duplicateElement: (id: string) => void;
  setSelected: (id: string | null) => void;
  reorderLayers: (idsInOrder: string[]) => void;
  toggleLayerVisibility: (id: string) => void;
  toggleLayerLock: (id: string) => void;
  setTemplate: (templateKey: keyof typeof templates) => void;
  setZoom: (zoom: number) => void;
  toggleGrid: () => void;
  saveProject: () => string;
  loadProject: (json: string) => void;
  undo: () => void;
  redo: () => void;
}

const snapshot = (state: EditorState): ProjectData => ({
  width: state.width,
  height: state.height,
  background: state.background,
  zoom: state.zoom,
  layers: state.elements,
});

const withHistory = (state: EditorState): Partial<EditorState> => ({
  history: [...state.history, snapshot(state)].slice(-100),
  future: [],
});

export const useEditorStore = create<EditorState>((set, get) => ({
  width: 1080,
  height: 1080,
  background: '#ffffff',
  zoom: 0.5,
  elements: [],
  selectedId: null,
  history: [],
  future: [],
  gridEnabled: false,

  addElement: (partial = {}) =>
    set((state) => ({
      ...withHistory(state),
      elements: [
        ...state.elements,
        {
          id: nanoid(),
          name: partial.name ?? `Layer ${state.elements.length + 1}`,
          type: partial.type ?? 'rect',
          x: partial.x ?? 120,
          y: partial.y ?? 120,
          width: partial.width ?? 220,
          height: partial.height ?? 120,
          rotation: partial.rotation ?? 0,
          opacity: partial.opacity ?? 1,
          visible: partial.visible ?? true,
          locked: partial.locked ?? false,
          fill: partial.fill ?? '#60a5fa',
          layerOrder: state.elements.length,
          text: partial.text ?? 'Texto editável',
          fontSize: partial.fontSize ?? 44,
          fontFamily: partial.fontFamily ?? 'Inter',
          stroke: partial.stroke ?? '#1e293b',
          strokeWidth: partial.strokeWidth ?? 0,
          imageSrc: partial.imageSrc,
          flipX: false,
          flipY: false,
          brightness: 0,
          contrast: 0,
          saturation: 0,
          blur: 0,
          ...partial,
        },
      ],
    })),

  updateElement: (id, updates) =>
    set((state) => ({
      ...withHistory(state),
      elements: state.elements.map((el) => (el.id === id ? { ...el, ...updates } : el)),
    })),

  removeElement: (id) =>
    set((state) => ({
      ...withHistory(state),
      elements: state.elements.filter((el) => el.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),

  duplicateElement: (id) =>
    set((state) => {
      const source = state.elements.find((el) => el.id === id);
      if (!source) return state;
      return {
        ...withHistory(state),
        elements: [
          ...state.elements,
          {
            ...source,
            id: nanoid(),
            name: `${source.name} copy`,
            x: source.x + 16,
            y: source.y + 16,
            layerOrder: state.elements.length,
          },
        ],
      };
    }),

  setSelected: (selectedId) => set({ selectedId }),

  reorderLayers: (idsInOrder) =>
    set((state) => ({
      ...withHistory(state),
      elements: idsInOrder
        .map((id, index) => {
          const element = state.elements.find((el) => el.id === id);
          return element ? { ...element, layerOrder: index } : null;
        })
        .filter((item): item is BaseElement => item !== null),
    })),

  toggleLayerVisibility: (id) =>
    set((state) => ({
      ...withHistory(state),
      elements: state.elements.map((el) => (el.id === id ? { ...el, visible: !el.visible } : el)),
    })),

  toggleLayerLock: (id) =>
    set((state) => ({
      ...withHistory(state),
      elements: state.elements.map((el) => (el.id === id ? { ...el, locked: !el.locked } : el)),
    })),

  setTemplate: (templateKey) => {
    const tpl = templates[templateKey];
    set((state) => ({
      ...withHistory(state),
      width: tpl.width,
      height: tpl.height,
      zoom: tpl.zoom,
      background: tpl.background,
      elements: [],
      selectedId: null,
    }));
  },

  setZoom: (zoom) => set({ zoom: Math.min(2, Math.max(0.1, zoom)) }),
  toggleGrid: () => set((state) => ({ gridEnabled: !state.gridEnabled })),

  saveProject: () => JSON.stringify(snapshot(get()), null, 2),

  loadProject: (json) => {
    try {
      const project = JSON.parse(json) as ProjectData;
      set((state) => ({
        ...withHistory(state),
        width: project.width,
        height: project.height,
        background: project.background,
        zoom: project.zoom,
        elements: project.layers,
        selectedId: null,
      }));
    } catch (error) {
      console.error('Falha ao carregar projeto', error);
    }
  },

  undo: () =>
    set((state) => {
      const previous = state.history[state.history.length - 1];
      if (!previous) return state;
      return {
        ...state,
        width: previous.width,
        height: previous.height,
        background: previous.background,
        zoom: previous.zoom,
        elements: previous.layers,
        history: state.history.slice(0, -1),
        future: [snapshot(state), ...state.future],
      };
    }),

  redo: () =>
    set((state) => {
      const next = state.future[0];
      if (!next) return state;
      return {
        ...state,
        width: next.width,
        height: next.height,
        background: next.background,
        zoom: next.zoom,
        elements: next.layers,
        history: [...state.history, snapshot(state)],
        future: state.future.slice(1),
      };
    }),
}));
