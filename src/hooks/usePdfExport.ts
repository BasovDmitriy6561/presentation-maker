import { useCallback } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import type { Presentation } from '../types/presentation';

export function usePdfExport() {
  const exportToPdf = useCallback(async (presentation: Presentation) => {
    const pdf = new jsPDF('l', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < presentation.slides.length; i++) {
      const slide = presentation.slides[i];
      
      const slideElement = document.querySelector(`[data-pdf-slide-id="${slide.id}"]`) as HTMLElement;
      if (!slideElement) continue;

      const canvas = await html2canvas(slideElement, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/jpeg', 1.0);

      if (i > 0) {
        pdf.addPage();
      }

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, (pdfHeight - imgHeight) / 2, imgWidth, imgHeight);
    }

    pdf.save(`${presentation.name}.pdf`);
  }, []);

  return { exportToPdf };
}