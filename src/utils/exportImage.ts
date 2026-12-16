import html2canvas from 'html2canvas';

export interface ExportResult {
  success: boolean;
  dataUrl?: string;
  blobUrl?: string;
  blob?: Blob;
  file?: File;
  error?: string;
}

// Convert image elements inside the target to inline data URLs to guarantee zero CORS/taint issues
async function convertImagesToDataUrls(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.src || img.src.startsWith('data:')) return;
      try {
        const response = await fetch(img.src);
        const blob = await response.blob();
        await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              img.src = reader.result;
            }
            resolve(null);
          };
          reader.readAsDataURL(blob);
        });
      } catch (err) {
        console.warn('Failed to inline image for html2canvas:', img.src, err);
      }
    })
  );
}

export async function generateStampCanvas(element: HTMLElement): Promise<HTMLCanvasElement | null> {
  if (!element) return null;

  try {
    // 1. Ensure fonts are loaded
    if ('fonts' in document) {
      await document.fonts.ready;
    }

    // 2. Pre-inline images to data URLs so canvas is never tainted
    await convertImagesToDataUrls(element);

    // 3. Ensure images are completely loaded in the DOM
    const images = Array.from(element.querySelectorAll('img'));
    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      })
    );

    // 4. Capture with html2canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: '#fbf8ee',
      scrollX: 0,
      scrollY: 0,
      imageTimeout: 15000,
    });

    return canvas;
  } catch (err: any) {
    console.error('html2canvas capture error:', err);
    return null;
  }
}

export async function downloadStampImage(
  element: HTMLElement,
  fileName: string = 'affidavit-2026-2027.png'
): Promise<ExportResult> {
  if (!element) {
    return { success: false, error: 'স্ট্যাম্প উপাদান পাওয়া যায়নি' };
  }

  try {
    const canvas = await generateStampCanvas(element);
    if (!canvas) {
      return { success: false, error: 'স্ট্যাম্প ক্যানভাস তৈরি করা সম্ভব হয়নি' };
    }

    // Convert to Blob
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((b) => resolve(b), 'image/png', 1.0);
    });

    let dataUrl = '';
    try {
      dataUrl = canvas.toDataURL('image/png', 1.0);
    } catch (e) {
      console.warn('toDataURL warning:', e);
    }

    const file = blob ? new File([blob], fileName, { type: 'image/png' }) : undefined;
    const blobUrl = blob ? URL.createObjectURL(blob) : dataUrl;

    // Trigger programmatic download via anchor click
    try {
      const link = document.createElement('a');
      link.href = blobUrl || dataUrl;
      link.download = fileName;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link);
        }
      }, 500);
    } catch (downloadErr) {
      console.warn('Programmatic click blocked or failed:', downloadErr);
    }

    return {
      success: true,
      dataUrl: dataUrl || blobUrl,
      blobUrl,
      blob: blob || undefined,
      file,
    };
  } catch (error: any) {
    console.error('Failed to export stamp image:', error);
    return { success: false, error: error?.message || 'ডাউনলোডে সমস্যা হয়েছে' };
  }
}
