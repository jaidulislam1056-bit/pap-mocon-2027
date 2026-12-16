import { toJpeg, toBlob } from 'html-to-image';
import html2canvas from 'html2canvas';

export interface ExportResult {
  success: boolean;
  dataUrl?: string;
  blobUrl?: string;
  blob?: Blob;
  file?: File;
  error?: string;
}

export async function downloadStampImage(
  element: HTMLElement,
  fileName: string = '2026-2027-stamp.jpg'
): Promise<ExportResult> {
  if (!element) {
    return { success: false, error: 'স্ট্যাম্প উপাদান পাওয়া যায়নি' };
  }

  // 1. Wait for document fonts to be ready
  if ('fonts' in document) {
    try {
      await document.fonts.ready;
    } catch (e) {
      // ignore
    }
  }

  // Primary Method: html-to-image (Native SVG foreignObject rendering - 100% OKLCH and modern CSS safe)
  try {
    const dataUrl = await toJpeg(element, {
      quality: 0.92,
      backgroundColor: '#fdf8e7',
      pixelRatio: 2,
      cacheBust: false,
    });

    let blob: Blob | undefined = undefined;
    let file: File | undefined = undefined;

    try {
      const b = await toBlob(element, {
        quality: 0.92,
        backgroundColor: '#fdf8e7',
        pixelRatio: 2,
      });
      if (b) {
        blob = b;
        file = new File([b], fileName, { type: 'image/jpeg' });
      }
    } catch (bErr) {
      console.warn('toBlob notice:', bErr);
    }

    // Trigger automatic browser download
    try {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link);
        }
      }, 1000);
    } catch (linkErr) {
      console.warn('Automatic link click blocked:', linkErr);
    }

    return {
      success: true,
      dataUrl,
      blobUrl: dataUrl,
      blob,
      file,
    };
  } catch (primaryErr) {
    console.warn('html-to-image fallback triggered:', primaryErr);

    // Secondary Fallback: html2canvas
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        logging: false,
        backgroundColor: '#fdf8e7',
        scrollX: 0,
        scrollY: 0,
      });

      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const b = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.92));
      const file = b ? new File([b], fileName, { type: 'image/jpeg' }) : undefined;

      // Trigger automatic browser download
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link);
        }
      }, 1000);

      return {
        success: true,
        dataUrl,
        blobUrl: dataUrl,
        blob: b || undefined,
        file,
      };
    } catch (fallbackErr: any) {
      console.error('All export methods failed:', fallbackErr);
      return { success: false, error: fallbackErr?.message || 'ডাউনলোডে সমস্যা হয়েছে' };
    }
  }
}
