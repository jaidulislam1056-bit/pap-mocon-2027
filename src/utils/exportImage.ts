import { toCanvas, toJpeg } from 'html-to-image';
import html2canvas from 'html2canvas';

export interface ExportResult {
  success: boolean;
  dataUrl?: string;
  blobUrl?: string;
  blob?: Blob;
  file?: File;
  error?: string;
}

// Exact 9:16 Full HD dimensions (1080 x 1920)
const HD_CANVAS_WIDTH = 1080;
const HD_CANVAS_HEIGHT = 1920;

export async function downloadStampImage(
  element: HTMLElement,
  fileName: string = '2026-2027-stamp.jpg'
): Promise<ExportResult> {
  if (!element) {
    return { success: false, error: 'স্ট্যাম্প উপাদান পাওয়া যায়নি' };
  }

  // 1. Wait for document fonts to settle
  if ('fonts' in document) {
    try {
      await document.fonts.ready;
    } catch (e) {
      // ignore
    }
  }

  try {
    let finalCanvas: HTMLCanvasElement | null = null;
    let dataUrl = '';
    let blob: Blob | null = null;

    // Check if element is our dedicated 1080x1920 HD stamp node
    const isHDNode =
      element.id === 'stamp-916-hd-node' ||
      element.offsetWidth >= 900 ||
      element.getAttribute('id') === 'stamp-916-hd-node';

    if (isHDNode) {
      try {
        finalCanvas = await toCanvas(element, {
          width: HD_CANVAS_WIDTH,
          height: HD_CANVAS_HEIGHT,
          canvasWidth: HD_CANVAS_WIDTH,
          canvasHeight: HD_CANVAS_HEIGHT,
          pixelRatio: 1, // 1:1 on 1080x1920 guarantees exact 1080x1920 Full HD output
          backgroundColor: '#f6f4e6',
          cacheBust: false,
          style: {
            margin: '0',
            marginLeft: '0',
            marginRight: '0',
            marginTop: '0',
            marginBottom: '0',
            transform: 'none',
            boxShadow: 'none',
            position: 'static',
            left: '0',
            top: '0',
          },
        });
      } catch (toCanvasErr) {
        console.warn('html-to-image toCanvas failed on HD node, trying toJpeg:', toCanvasErr);
        try {
          dataUrl = await toJpeg(element, {
            width: HD_CANVAS_WIDTH,
            height: HD_CANVAS_HEIGHT,
            canvasWidth: HD_CANVAS_WIDTH,
            canvasHeight: HD_CANVAS_HEIGHT,
            pixelRatio: 1,
            quality: 0.95,
            backgroundColor: '#f6f4e6',
            style: {
              margin: '0',
              marginLeft: '0',
              marginRight: '0',
              marginTop: '0',
              marginBottom: '0',
              transform: 'none',
              boxShadow: 'none',
              position: 'static',
              left: '0',
              top: '0',
            },
          });
        } catch (jpegErr) {
          console.warn('html-to-image toJpeg failed on HD node, fallback to html2canvas:', jpegErr);
          finalCanvas = await html2canvas(element, {
            width: HD_CANVAS_WIDTH,
            height: HD_CANVAS_HEIGHT,
            scale: 1,
            useCORS: true,
            allowTaint: false,
            logging: false,
            backgroundColor: '#f6f4e6',
            scrollX: 0,
            scrollY: 0,
          });
        }
      }
    } else {
      // Fallback: If responsive preview node is passed, render and fit onto 1080x1920 (9:16)
      try {
        const rawCanvas = await toCanvas(element, {
          pixelRatio: 2.5,
          backgroundColor: '#f6f4e6',
          style: {
            margin: '0',
            marginLeft: '0',
            marginRight: '0',
            marginTop: '0',
            marginBottom: '0',
            transform: 'none',
            boxShadow: 'none',
          },
        });

        finalCanvas = document.createElement('canvas');
        finalCanvas.width = HD_CANVAS_WIDTH;
        finalCanvas.height = HD_CANVAS_HEIGHT;
        const ctx = finalCanvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#f6f4e6';
          ctx.fillRect(0, 0, HD_CANVAS_WIDTH, HD_CANVAS_HEIGHT);

          const scale = Math.min(HD_CANVAS_WIDTH / rawCanvas.width, HD_CANVAS_HEIGHT / rawCanvas.height);
          const drawW = rawCanvas.width * scale;
          const drawH = rawCanvas.height * scale;
          const drawX = (HD_CANVAS_WIDTH - drawW) / 2;
          const drawY = (HD_CANVAS_HEIGHT - drawH) / 2;
          ctx.drawImage(rawCanvas, drawX, drawY, drawW, drawH);
        }
      } catch (fbErr) {
        console.warn('Fallback capture error:', fbErr);
      }
    }

    // Ensure we have a 1080x1920 canvas or dataUrl
    if (finalCanvas) {
      // Verify dimensions
      if (finalCanvas.width !== HD_CANVAS_WIDTH || finalCanvas.height !== HD_CANVAS_HEIGHT) {
        const normalizedCanvas = document.createElement('canvas');
        normalizedCanvas.width = HD_CANVAS_WIDTH;
        normalizedCanvas.height = HD_CANVAS_HEIGHT;
        const normCtx = normalizedCanvas.getContext('2d');
        if (normCtx) {
          normCtx.fillStyle = '#f6f4e6';
          normCtx.fillRect(0, 0, HD_CANVAS_WIDTH, HD_CANVAS_HEIGHT);
          normCtx.drawImage(finalCanvas, 0, 0, HD_CANVAS_WIDTH, HD_CANVAS_HEIGHT);
          finalCanvas = normalizedCanvas;
        }
      }

      dataUrl = finalCanvas.toDataURL('image/jpeg', 0.95);
      blob = await new Promise<Blob | null>((resolve) => {
        finalCanvas!.toBlob(resolve, 'image/jpeg', 0.95);
      });
    } else if (dataUrl) {
      try {
        const res = await fetch(dataUrl);
        blob = await res.blob();
      } catch (blobErr) {
        console.warn('Failed to parse blob from dataUrl:', blobErr);
      }
    }

    if (!dataUrl && !blob) {
      return { success: false, error: 'ক্যানভাস রেন্ডার করা সম্ভব হয়নি' };
    }

    const file = blob ? new File([blob], fileName, { type: 'image/jpeg' }) : undefined;
    const blobUrl = blob ? URL.createObjectURL(blob) : dataUrl;

    // Trigger automatic browser download
    try {
      const link = document.createElement('a');
      link.href = dataUrl || blobUrl;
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
      console.warn('Programmatic download click caught:', linkErr);
    }

    return {
      success: true,
      dataUrl,
      blobUrl,
      blob: blob || undefined,
      file,
    };
  } catch (error: any) {
    console.error('Failed to export 9:16 HD stamp image:', error);
    return { success: false, error: error?.message || 'ডাউনলোডে সমস্যা হয়েছে' };
  }
}
