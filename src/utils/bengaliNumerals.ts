const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(num: number | string): string {
  return String(num).replace(/[0-9]/g, (digit) => bengaliDigits[parseInt(digit, 10)]);
}

export function generateBengaliSerialNumber(): string {
  const letters = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ', 'ঝ', 'ঞ'];
  const randomLetter = letters[Math.floor(Math.random() * letters.length)];
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `${randomLetter}-${toBengaliNumber(randomNum)}/২০২৬-২৭`;
}

export const bengaliMonths = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

export function getBengaliCurrentDate(): string {
  const now = new Date();
  const day = toBengaliNumber(now.getDate());
  const month = bengaliMonths[now.getMonth()];
  const year = toBengaliNumber(now.getFullYear());
  return `${day} ${month}, ${year} খ্রিষ্টাব্দ`;
}
