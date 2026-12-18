import { EXACT_STAMP_HEADER_BASE64 } from '../assets/exactStampHeaderBase64';
import { toBengaliNumber } from './bengaliNumerals';

export interface StampRenderData {
  fullName: string;
  nickname?: string;
  dateBengali: string;
  serialNumber: string;
  sins: string[];
  pledges: string[];
  penaltyFeast?: string;
  appUrl?: string;
}

export interface ExportResult {
  success: boolean;
  dataUrl?: string;
  blobUrl?: string;
  blob?: Blob;
  file?: File;
  error?: string;
}

// Fixed portrait output size: 900 x 1350 pixels (2:3 ratio, sharp on Facebook and Gallery)
export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 1350;

/**
 * Robust text wrapping for Canvas 2D supporting Bengali ligatures and long inputs
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  if (!text) return [];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!word) continue;

    // If a single word is wider than maxWidth, break by characters
    if (ctx.measureText(word).width > maxWidth) {
      if (currentLine) {
        lines.push(currentLine);
        currentLine = '';
      }
      for (const char of word) {
        const testCharLine = currentLine + char;
        if (ctx.measureText(testCharLine).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = char;
        } else {
          currentLine = testCharLine;
        }
      }
      continue;
    }

    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Safely load an image with fallback
 */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Dedicated Canvas-based JPG renderer producing crisp 900 x 1350 output
 */
export async function renderStampToJpgCanvas(
  data: StampRenderData
): Promise<HTMLCanvasElement> {
  // 1. Wait for document fonts to settle before rendering so Bangla text never breaks
  if ('fonts' in document) {
    try {
      await document.fonts.ready;
    } catch (e) {
      // fallback
    }
  }
  await new Promise((r) => setTimeout(r, 60));

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas 2D context');

  const {
    fullName,
    nickname,
    dateBengali,
    serialNumber,
    sins,
    pledges,
    penaltyFeast = 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।',
    appUrl = 'https://papmocon2027.vercel.app',
  } = data;

  const hasName = Boolean(fullName && fullName.trim().length > 0);
  const displayName = hasName ? fullName.trim() : '[এখানে আপনার নাম প্রদর্শিত হবে]';
  const displayNickname = nickname?.trim() ? `(ওরফে "${nickname.trim()}")` : '';

  // A. Vintage parchment background
  ctx.fillStyle = '#f7f4ea';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Soft vignette gradient
  const bgGrad = ctx.createRadialGradient(
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    150,
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    750
  );
  bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
  bgGrad.addColorStop(0.7, 'rgba(247, 243, 230, 0.4)');
  bgGrad.addColorStop(1, 'rgba(235, 226, 206, 0.6)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle security paper dot pattern
  ctx.fillStyle = 'rgba(6, 95, 70, 0.02)';
  for (let px = 18; px < CANVAS_WIDTH - 18; px += 20) {
    for (let py = 18; py < CANVAS_HEIGHT - 18; py += 20) {
      ctx.fillRect(px, py, 1.2, 1.2);
    }
  }

  // B. Double legal borders
  const OUTER_MARGIN = 16;
  const INNER_MARGIN = 24;

  // Outer border (3.5px #065f46)
  ctx.strokeStyle = '#065f46';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(
    OUTER_MARGIN,
    OUTER_MARGIN,
    CANVAS_WIDTH - OUTER_MARGIN * 2,
    CANVAS_HEIGHT - OUTER_MARGIN * 2
  );

  // Inner border (2px #047857)
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 2;
  ctx.strokeRect(
    INNER_MARGIN,
    INNER_MARGIN,
    CANVAS_WIDTH - INNER_MARGIN * 2,
    CANVAS_HEIGHT - INNER_MARGIN * 2
  );

  // Corner ornaments ❖
  ctx.fillStyle = '#065f46';
  ctx.font = 'bold 16px "Hind Siliguri", "Tiro Bangla", serif';
  ctx.fillText('❖', INNER_MARGIN + 6, INNER_MARGIN + 16);
  ctx.fillText('❖', CANVAS_WIDTH - INNER_MARGIN - 18, INNER_MARGIN + 16);
  ctx.fillText('❖', INNER_MARGIN + 6, CANVAS_HEIGHT - INNER_MARGIN - 8);
  ctx.fillText('❖', CANVAS_WIDTH - INNER_MARGIN - 18, CANVAS_HEIGHT - INNER_MARGIN - 8);

  // C. Faint Center Watermark Seal (Bangladesh Govt Seal Watermark)
  ctx.save();
  ctx.strokeStyle = 'rgba(6, 95, 70, 0.045)';
  ctx.fillStyle = 'rgba(6, 95, 70, 0.035)';
  const wCenterX = CANVAS_WIDTH / 2;
  const wCenterY = 740;
  ctx.beginPath();
  ctx.arc(wCenterX, wCenterY, 170, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(wCenterX, wCenterY, 155, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(wCenterX, wCenterY, 125, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Content geometry
  const CONTENT_X = 42;
  const CONTENT_W = CANVAS_WIDTH - CONTENT_X * 2; // 816px
  let currentY = 40;

  // D. Reference 100-Taka Stamp Header Image with Aspect-Ratio Protection
  const headerBoxH = 158;
  ctx.fillStyle = '#eef7f2';
  ctx.fillRect(CONTENT_X, currentY, CONTENT_W, headerBoxH);
  ctx.strokeStyle = '#065f46';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(CONTENT_X, currentY, CONTENT_W, headerBoxH);

  // Load and draw base64 reference header
  const headerImg = await loadImage(EXACT_STAMP_HEADER_BASE64);
  if (headerImg && headerImg.width > 0) {
    const scale = Math.min((CONTENT_W - 6) / headerImg.width, (headerBoxH - 6) / headerImg.height);
    const drawW = headerImg.width * scale;
    const drawH = headerImg.height * scale;
    const drawX = CONTENT_X + (CONTENT_W - drawW) / 2;
    const drawY = currentY + (headerBoxH - drawH) / 2;
    ctx.drawImage(headerImg, drawX, drawY, drawW, drawH);
  } else {
    // Graceful vector fallback if image is missing
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 24px "Tiro Bangla", "Hind Siliguri", serif';
    ctx.textAlign = 'center';
    ctx.fillText('গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', CANVAS_WIDTH / 2, currentY + 55);
    ctx.font = 'bold 36px "Hind Siliguri", sans-serif';
    ctx.fillText('৳ ১০০', CANVAS_WIDTH / 2, currentY + 105);
    ctx.font = 'bold 18px "Tiro Bangla", serif';
    ctx.fillText('একশত টাকা', CANVAS_WIDTH / 2, currentY + 140);
    ctx.textAlign = 'left';
  }
  currentY += headerBoxH + 8;

  // E. Authentic Serial Row Under Header
  ctx.font = 'bold 15px "Tiro Bangla", "Hind Siliguri", serif';
  ctx.fillStyle = '#374151';
  ctx.fillText('গঙ ৩৭৩১১০১', CONTENT_X + 2, currentY + 12);

  ctx.textAlign = 'right';
  ctx.font = '600 13.5px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#065f46';
  ctx.fillText('১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প', CONTENT_X + CONTENT_W - 2, currentY + 12);
  ctx.textAlign = 'left';
  currentY += 22;

  // F. Sub-header Legal Banner
  const bannerH = 28;
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X, currentY, CONTENT_W, bannerH, 4);
  ctx.fill();

  ctx.fillStyle = '#fdf8e7';
  ctx.font = 'bold 14px "Hind Siliguri", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প', CANVAS_WIDTH / 2, currentY + 19);
  ctx.textAlign = 'left';
  currentY += bannerH + 8;

  // G. Metadata Row (দলিল নং & তারিখ)
  ctx.font = 'normal 14px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#78716c';
  ctx.fillText('দলিল নং: ', CONTENT_X + 2, currentY + 14);

  const regLabelW = ctx.measureText('দলিল নং: ').width;
  ctx.fillStyle = '#ecfdf5';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X + 2 + regLabelW, currentY, 150, 22, 4);
  ctx.fill();
  ctx.strokeStyle = '#6ee7b7';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.font = 'bold 13.5px monospace';
  ctx.fillStyle = '#064e3b';
  ctx.fillText(serialNumber, CONTENT_X + 8 + regLabelW, currentY + 16);

  ctx.textAlign = 'right';
  ctx.font = 'normal 14px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#78716c';
  const dateStr = `তারিখ: ${dateBengali}`;
  ctx.fillText(dateStr, CONTENT_X + CONTENT_W - 2, currentY + 14);
  ctx.textAlign = 'left';

  currentY += 26;
  ctx.strokeStyle = 'rgba(6, 95, 70, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X, currentY);
  ctx.lineTo(CONTENT_X + CONTENT_W, currentY);
  ctx.stroke();
  currentY += 10;

  // H. Document Main Title
  ctx.textAlign = 'center';
  ctx.font = 'bold 22px "Hind Siliguri", "Tiro Bangla", serif';
  ctx.fillStyle = '#065f46';
  ctx.fillText('২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র', CANVAS_WIDTH / 2, currentY + 18);

  const titleW = ctx.measureText('২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র').width;
  ctx.strokeStyle = '#065f46';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CANVAS_WIDTH / 2 - titleW / 2, currentY + 24);
  ctx.lineTo(CANVAS_WIDTH / 2 + titleW / 2, currentY + 24);
  ctx.stroke();

  ctx.font = 'italic 13px "Hind Siliguri", serif';
  ctx.fillStyle = '#57534e';
  ctx.fillText('(বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)', CANVAS_WIDTH / 2, currentY + 42);
  ctx.textAlign = 'left';
  currentY += 50;

  // I. Affidavit Paragraph (Legal Preamble) with line wrapping
  ctx.font = '14px "Hind Siliguri", sans-serif';
  const preambleText = `আমি, ${displayName} ${displayNickname}, সজ্ঞানে ও সুস্থ মস্তিষ্কে এই মর্মে অঙ্গীকার করিতেছি যে, ২০২৬ সালে আমি নানাবিধ গুরুতর অথচ মজার অপরাধ করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে ক্ষমা প্রার্থনাপূর্বক নিম্নোক্ত শপথসমূহ গ্রহণ করিলাম:`;
  const preambleLines = wrapText(ctx, preambleText, CONTENT_W - 24);
  const preambleLineH = 20;
  const preambleBoxH = preambleLines.length * preambleLineH + 16;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X, currentY, CONTENT_W, preambleBoxH, 6);
  ctx.fill();
  ctx.strokeStyle = '#e7e5e4';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#292524';
  for (let i = 0; i < preambleLines.length; i++) {
    ctx.fillText(preambleLines[i], CONTENT_X + 12, currentY + 12 + (i + 1) * preambleLineH - 4);
  }
  currentY += preambleBoxH + 8;

  // J. 2026 Sins List Box
  ctx.font = '13.5px "Hind Siliguri", sans-serif';
  const sinsLinesData: { num: string; lines: string[] }[] = [];
  if (sins.length > 0) {
    sins.forEach((sin, idx) => {
      const numBadge = `(${toBengaliNumber(idx + 1)})`;
      const lines = wrapText(ctx, sin, CONTENT_W - 56);
      sinsLinesData.push({ num: numBadge, lines });
    });
  }

  let sinsInnerContentH = 24; // title row
  if (sinsLinesData.length === 0) {
    sinsInnerContentH += 18;
  } else {
    sinsLinesData.forEach((item) => {
      sinsInnerContentH += item.lines.length * 18 + 4;
    });
  }
  const sinsBoxH = sinsInnerContentH + 12;

  ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X, currentY, CONTENT_W, sinsBoxH, 6);
  ctx.fill();
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Sins Header
  ctx.fillStyle = '#451a03';
  ctx.font = 'bold 14px "Hind Siliguri", sans-serif';
  ctx.fillText('১. ২০২৬ সালের ক্ষমাপ্রার্থনাকৃত অপরাধসমূহ (পাপের খতিয়ান):', CONTENT_X + 10, currentY + 18);

  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X + 10, currentY + 24);
  ctx.lineTo(CONTENT_X + CONTENT_W - 10, currentY + 24);
  ctx.stroke();

  let itemY = currentY + 38;
  if (sinsLinesData.length === 0) {
    ctx.font = 'italic 13px "Hind Siliguri", sans-serif';
    ctx.fillStyle = '#78716c';
    ctx.fillText('(কোনো নির্দিষ্ট পাপ নির্বাচন করা হয়নি)', CONTENT_X + 12, itemY);
  } else {
    sinsLinesData.forEach((item) => {
      ctx.font = 'bold 13px "Hind Siliguri", sans-serif';
      ctx.fillStyle = '#92400e';
      ctx.fillText(item.num, CONTENT_X + 12, itemY);

      ctx.font = '13.5px "Hind Siliguri", sans-serif';
      ctx.fillStyle = '#1c1917';
      item.lines.forEach((l, lIdx) => {
        ctx.fillText(l, CONTENT_X + 38, itemY + lIdx * 18);
      });
      itemY += item.lines.length * 18 + 4;
    });
  }
  currentY += sinsBoxH + 8;

  // K. 2027 Pledges List Box
  ctx.font = '13.5px "Hind Siliguri", sans-serif';
  const pledgesLinesData: { num: string; lines: string[] }[] = [];
  if (pledges.length > 0) {
    pledges.forEach((pledge, idx) => {
      const numBadge = `(${toBengaliNumber(idx + 1)})`;
      const lines = wrapText(ctx, pledge, CONTENT_W - 56);
      pledgesLinesData.push({ num: numBadge, lines });
    });
  }

  let pledgesInnerContentH = 24;
  if (pledgesLinesData.length === 0) {
    pledgesInnerContentH += 18;
  } else {
    pledgesLinesData.forEach((item) => {
      pledgesInnerContentH += item.lines.length * 18 + 4;
    });
  }
  const pledgesBoxH = pledgesInnerContentH + 12;

  ctx.fillStyle = 'rgba(236, 253, 245, 0.95)';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X, currentY, CONTENT_W, pledgesBoxH, 6);
  ctx.fill();
  ctx.strokeStyle = '#a7f3d0';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Pledges Header
  ctx.fillStyle = '#064e3b';
  ctx.font = 'bold 14px "Hind Siliguri", sans-serif';
  ctx.fillText('২. ২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথনামা):', CONTENT_X + 10, currentY + 18);

  ctx.strokeStyle = '#a7f3d0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X + 10, currentY + 24);
  ctx.lineTo(CONTENT_X + CONTENT_W - 10, currentY + 24);
  ctx.stroke();

  itemY = currentY + 38;
  if (pledgesLinesData.length === 0) {
    ctx.font = 'italic 13px "Hind Siliguri", sans-serif';
    ctx.fillStyle = '#78716c';
    ctx.fillText('(কোনো নির্দিষ্ট শপথ নির্বাচন করা হয়নি)', CONTENT_X + 12, itemY);
  } else {
    pledgesLinesData.forEach((item) => {
      ctx.font = 'bold 13px "Hind Siliguri", sans-serif';
      ctx.fillStyle = '#065f46';
      ctx.fillText(item.num, CONTENT_X + 12, itemY);

      ctx.font = '13.5px "Hind Siliguri", sans-serif';
      ctx.fillStyle = '#1c1917';
      item.lines.forEach((l, lIdx) => {
        ctx.fillText(l, CONTENT_X + 38, itemY + lIdx * 18);
      });
      itemY += item.lines.length * 18 + 4;
    });
  }
  currentY += pledgesBoxH + 8;

  // L. Penalty Clause Box
  ctx.font = '13.5px "Hind Siliguri", sans-serif';
  const penaltyLabel = 'দণ্ডবিধি ও জরিমানা শর্ত: ';
  const penaltyLines = wrapText(ctx, penaltyLabel + penaltyFeast, CONTENT_W - 24);
  const penaltyBoxH = penaltyLines.length * 18 + 14;

  ctx.fillStyle = 'rgba(254, 242, 242, 0.95)';
  ctx.beginPath();
  ctx.roundRect(CONTENT_X, currentY, CONTENT_W, penaltyBoxH, 6);
  ctx.fill();
  ctx.strokeStyle = '#fecaca';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#991b1b';
  ctx.font = 'bold 13.5px "Hind Siliguri", sans-serif';
  ctx.fillText(penaltyLabel, CONTENT_X + 12, currentY + 18);

  const pLabelW = ctx.measureText(penaltyLabel).width;
  ctx.fillStyle = '#1c1917';
  ctx.font = '13.5px "Hind Siliguri", sans-serif';

  if (penaltyLines.length === 1) {
    ctx.fillText(penaltyFeast, CONTENT_X + 12 + pLabelW, currentY + 18);
  } else {
    // Multi-line wrap
    for (let pi = 0; pi < penaltyLines.length; pi++) {
      if (pi === 0) {
        // Line without the label prefix
        const rest = penaltyLines[0].substring(penaltyLabel.length);
        ctx.fillText(rest, CONTENT_X + 12 + pLabelW, currentY + 18);
      } else {
        ctx.fillText(penaltyLines[pi], CONTENT_X + 12, currentY + 18 + pi * 18);
      }
    }
  }
  currentY += penaltyBoxH + 12;

  // M. Dedicated Bottom Row: Witness (Left) | Red Seal (Center Column) | Signature (Right)
  // ZERO OVERLAP guaranteed by explicit 3-zone layout!
  const footerRowTop = Math.max(currentY, CANVAS_HEIGHT - 185);

  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X, footerRowTop);
  ctx.lineTo(CONTENT_X + CONTENT_W, footerRowTop);
  ctx.stroke();

  const sealCenterX = CANVAS_WIDTH / 2; // 450
  const sealCenterY = footerRowTop + 36;
  const sealRadius = 35;

  // 1. Left Zone: Witness (x: 42 to 340)
  ctx.font = 'italic 12.5px "Tiro Bangla", serif';
  ctx.fillStyle = '#78716c';
  ctx.fillText('(বিবেক ও বন্ধুমহল)', CONTENT_X + 4, footerRowTop + 24);

  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X + 2, footerRowTop + 30);
  ctx.lineTo(CONTENT_X + 220, footerRowTop + 30);
  ctx.stroke();

  ctx.font = 'bold 13.5px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#1c1917';
  ctx.fillText('সাক্ষী ও জামিনদার', CONTENT_X + 4, footerRowTop + 46);

  ctx.font = '12px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#78716c';
  ctx.fillText('বিজ্ঞ বন্ধু আদালত', CONTENT_X + 4, footerRowTop + 62);

  // 2. Center Zone: Dedicated Red Circular Official Seal (x: 410 to 490) - ZERO OVERLAP
  ctx.save();
  ctx.translate(sealCenterX, sealCenterY);
  ctx.rotate(-0.1); // subtle authentic stamp rotation

  ctx.fillStyle = 'rgba(254, 242, 242, 0.75)';
  ctx.beginPath();
  ctx.arc(0, 0, sealRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.arc(0, 0, sealRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, sealRadius - 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 7px "Hind Siliguri", sans-serif';
  ctx.fillText('★ গণ আদালত ★', 0, -16);

  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 9.5px "Hind Siliguri", sans-serif';
  ctx.fillText('সত্যায়িত ও', 0, -3);
  ctx.fillText('অনুমোদিত', 0, 9);

  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 7.5px monospace';
  ctx.fillText('২০২৬-২০২৭', 0, 22);
  ctx.restore();

  // 3. Right Zone: Affiant Signature (x: 560 to 858)
  ctx.textAlign = 'right';
  ctx.font = 'bold 15px "Hind Siliguri", "Tiro Bangla", serif';
  ctx.fillStyle = '#065f46';
  const signDisplayName = hasName ? displayName : 'স্বাক্ষর';
  ctx.fillText(signDisplayName, CONTENT_X + CONTENT_W - 4, footerRowTop + 24);

  ctx.strokeStyle = '#065f46';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X + CONTENT_W - 220, footerRowTop + 30);
  ctx.lineTo(CONTENT_X + CONTENT_W - 2, footerRowTop + 30);
  ctx.stroke();

  ctx.font = 'bold 13.5px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#1c1917';
  ctx.fillText('হলফকারীর স্বাক্ষর', CONTENT_X + CONTENT_W - 4, footerRowTop + 46);

  ctx.font = '12px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#78716c';
  const subSign = (displayNickname && nickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত');
  ctx.fillText(subSign, CONTENT_X + CONTENT_W - 4, footerRowTop + 62);
  ctx.textAlign = 'left';

  // N. Authentic Slogan from Reference Image
  const sloganY = footerRowTop + 82;
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CONTENT_X, sloganY);
  ctx.lineTo(CONTENT_X + CONTENT_W, sloganY);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = 'italic 600 15px "Tiro Bangla", "Hind Siliguri", serif';
  ctx.fillStyle = '#374151';
  ctx.fillText('“দেশপ্রেমের শপথ নিন, দুর্নীতিকে বিদায় দিন”', CANVAS_WIDTH / 2, sloganY + 20);

  // O. Footer URL & Watermark
  const bottomLinkY = sloganY + 36;
  ctx.textAlign = 'left';
  ctx.font = '12px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#6b7280';
  ctx.fillText('গণ-মজা ও অঙ্গীকার দলিল • ২০২৬-২০২৭', CONTENT_X + 2, bottomLinkY);

  ctx.textAlign = 'right';
  ctx.font = 'bold 12px monospace';
  ctx.fillStyle = '#065f46';
  ctx.fillText(appUrl, CONTENT_X + CONTENT_W - 2, bottomLinkY);
  ctx.textAlign = 'left';

  return canvas;
}

/**
 * High-reliability download helper using pure Canvas 2D export
 */
export async function downloadStampImage(
  data: StampRenderData,
  fileName: string = 'papmocon-2027-stamp.jpg'
): Promise<ExportResult> {
  try {
    const canvas = await renderStampToJpgCanvas(data);

    // Export as requested: papmocon-2027-stamp.jpg via canvas.toDataURL("image/jpeg", 0.92) and canvas.toBlob
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, 'image/jpeg', 0.92);
    });

    if (!dataUrl && !blob) {
      return { success: false, error: 'ক্যানভাস এক্সপোর্ট করা সম্ভব হয়নি।' };
    }

    const file = blob ? new File([blob], fileName, { type: 'image/jpeg' }) : undefined;
    const blobUrl = blob ? URL.createObjectURL(blob) : dataUrl;

    // Trigger immediate browser download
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
    } catch (e) {
      console.warn('Programmatic click caught:', e);
    }

    return {
      success: true,
      dataUrl,
      blobUrl,
      blob: blob || undefined,
      file,
    };
  } catch (err: any) {
    console.error('Failed to render stamp canvas JPG:', err);
    return {
      success: false,
      error: err?.message || 'জেপিজি তৈরিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    };
  }
}
