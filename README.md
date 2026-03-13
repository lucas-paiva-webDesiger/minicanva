# Mini Canva

Editor gráfico estilo Canva com React + TypeScript + Konva + Zustand + Tailwind e suporte desktop via Electron.

## Recursos implementados

- Layout profissional com topo, menu lateral, canvas e painel de propriedades.
- Sistema de camadas com visibilidade, bloqueio, duplicação e remoção.
- Criação de texto, formas, linhas, setas, stickers e upload de imagem.
- Templates rápidos (post, story, thumbnail, banner).
- Histórico Undo/Redo e atalhos (Ctrl/Cmd+C, Ctrl/Cmd+V, Ctrl/Cmd+Z, Del).
- Salvamento e abertura de projeto `.design` em JSON.
- Base para filtros, removedor de fundo e exportações.
- Aplicativo desktop com Electron (`npm run electron:dev`).

## Rodar

```bash
npm install
npm run dev
```

## Rodar desktop

```bash
npm run electron:dev
```

## Build

```bash
npm run build
npm run electron:build
```
