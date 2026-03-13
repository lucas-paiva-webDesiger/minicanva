import type Konva from 'konva';

export const exportImage = (
  stage: Konva.Stage,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp',
  filename: string,
) => {
  const dataURL = stage.toDataURL({ pixelRatio: 2, mimeType, quality: 0.95 });
  const a = document.createElement('a');
  a.href = dataURL;
  a.download = filename;
  a.click();
};

export const exportPDF = async (stage: Konva.Stage, filename: string) => {
  const { jsPDF } = await import('jspdf');
  const img = stage.toDataURL({ pixelRatio: 2, mimeType: 'image/png' });
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [stage.width(), stage.height()] });
  pdf.addImage(img, 'PNG', 0, 0, stage.width(), stage.height());
  pdf.save(filename);
};
