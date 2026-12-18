import React, { forwardRef } from 'react';
import { toBengaliNumber } from '../utils/bengaliNumerals';
import { EXACT_STAMP_HEADER_BASE64 } from '../assets/exactStampHeaderBase64';

export interface StampPaperProps {
  fullName: string;
  nickname?: string;
  dateBengali: string;
  serialNumber: string;
  sins: string[];
  pledges: string[];
  penaltyFeast?: string;
  appUrl?: string;
}

export const StampPaper = forwardRef<HTMLDivElement, StampPaperProps>(
  (
    {
      fullName,
      nickname,
      dateBengali,
      serialNumber,
      sins,
      pledges,
      penaltyFeast = 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।',
      appUrl = 'https://papmocon2027.vercel.app',
    },
    ref
  ) => {
    const hasName = Boolean(fullName && fullName.trim().length > 0);
    const displayName = hasName ? fullName.trim() : '';
    const displayNickname = nickname?.trim() ? `(ওরফে "${nickname.trim()}")` : '';

    return (
      <div
        ref={ref}
        id="stamp-paper-node"
        className="relative w-full max-w-[420px] mx-auto p-2.5 sm:p-3.5 text-stone-900 shadow-xl select-none overflow-hidden rounded-sm"
        style={{
          boxSizing: 'border-box',
          fontFamily: "'Hind Siliguri', 'Tiro Bangla', sans-serif",
          backgroundColor: '#f6f4e6',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.75) 0%, rgba(246, 244, 230, 0.4) 100%),
            radial-gradient(rgba(6, 95, 70, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 12px 12px',
        }}
      >
        {/* Authentic Center Watermark of Bangladesh Government Non-Judicial Stamp */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.05] z-0 select-none"
          style={{ width: '220px', height: '220px' }}
        >
          <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none" stroke="#065f46">
            <circle cx="200" cy="200" r="185" strokeWidth="4" />
            <circle cx="200" cy="200" r="172" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="200" cy="200" r="135" strokeWidth="2" />
            <g transform="translate(140, 150) scale(0.6)" strokeWidth="3" fill="#065f46" fillOpacity="0.3">
              <path d="M 100 20 C 80 50 85 90 100 110 C 115 90 120 50 100 20 Z" />
              <path d="M 100 110 C 70 80 40 65 20 70 C 35 95 65 115 100 110 Z" />
              <path d="M 100 110 C 130 80 160 65 180 70 C 165 95 135 115 100 110 Z" />
              <path d="M 10 130 Q 55 115 100 130 T 190 130" strokeWidth="3" fill="none" />
              <path d="M 25 145 Q 65 132 100 145 T 175 145" strokeWidth="2.5" fill="none" />
              <circle cx="45" cy="35" r="4" fill="#065f46" />
              <circle cx="65" cy="20" r="4" fill="#065f46" />
              <circle cx="135" cy="20" r="4" fill="#065f46" />
              <circle cx="155" cy="35" r="4" fill="#065f46" />
            </g>
          </svg>
        </div>

        {/* Outer Authentic Legal Border */}
        <div className="border-[2px] border-[#065f46] p-1 rounded-xs relative z-1" style={{ backgroundColor: '#f6f4e6' }}>
          <div className="border border-[#047857]/80 p-2 sm:p-2.5 relative" style={{ backgroundColor: '#f6f4e6' }}>
            {/* Corner Ornaments */}
            <div className="absolute top-0.5 left-1 text-[#065f46] text-[9px] font-bold leading-none select-none">❖</div>
            <div className="absolute top-0.5 right-1 text-[#065f46] text-[9px] font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-0.5 left-1 text-[#065f46] text-[9px] font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-0.5 right-1 text-[#065f46] text-[9px] font-bold leading-none select-none">❖</div>

            {/* Reference Bangladesh 100-Taka Non-Judicial Stamp Header Artwork */}
            <div className="mb-1 rounded-xs overflow-hidden shadow-xs bg-[#eef7f2] border border-[#065f46]">
              <img
                src={EXACT_STAMP_HEADER_BASE64}
                alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার - ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প"
                className="w-full h-auto object-contain block max-h-[110px] sm:max-h-[125px]"
                loading="eager"
              />
            </div>

            {/* Authentic Serial Row Matching Reference Image */}
            <div className="flex items-center justify-between text-[9.5px] sm:text-[10px] font-bold text-stone-700 px-0.5 mb-1 font-bengali-serif">
              <span>গঙ ৩৭৩১১০১</span>
              <span className="text-[#065f46] font-medium text-[9px]">১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প</span>
            </div>

            {/* Sub-header Legal Banner */}
            <div className="bg-[#065f46] text-[#fdf8e7] px-2 py-0.5 rounded-xs text-center mb-1.5 shadow-xs">
              <div className="text-[9px] sm:text-[9.5px] uppercase font-medium">
                গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প
              </div>
            </div>

            {/* Metadata Row: Serial Number & Date */}
            <div className="flex items-center justify-between text-[9.5px] sm:text-[10px] text-[#065f46] font-semibold pb-1 border-b border-[#065f46]/35 mb-1.5 px-0.5">
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">দলিল নং:</span>
                <span className="font-mono bg-emerald-50 text-emerald-950 px-1 py-0.5 rounded border border-emerald-300 text-[9px]">
                  {serialNumber}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">তারিখ:</span>
                <span className="text-stone-900 font-bold">{dateBengali}</span>
              </div>
            </div>

            {/* Document Main Title */}
            <div className="text-center my-1.5">
              <h1 className="text-xs sm:text-sm font-bold text-[#065f46] tracking-tight border-b-2 border-[#065f46] inline-block pb-0.5">
                ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
              </h1>
              <p className="text-[9px] sm:text-[10px] text-stone-600 mt-0.5 italic">
                (বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)
              </p>
            </div>

            {/* Formal Legal Preamble with overflow-wrap: anywhere and word-break: break-word */}
            <div
              className="text-[10px] sm:text-[10.5px] leading-[1.42] text-stone-800 text-justify mb-2 p-1.5 rounded border border-stone-200"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                overflowWrap: 'anywhere',
                wordBreak: 'break-word',
              }}
            >
              <p className="break-words">
                আমি,{' '}
                {hasName ? (
                  <strong
                    className="text-stone-950 font-bold underline decoration-[#065f46] underline-offset-2 break-words"
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                  >
                    {displayName}
                  </strong>
                ) : (
                  <span className="text-stone-400 font-normal italic border-b border-dashed border-stone-400 px-1">
                    [এখানে আপনার নাম প্রদর্শিত হবে]
                  </span>
                )}{' '}
                {displayNickname && (
                  <span
                    className="font-medium text-[#047857] break-words"
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                  >
                    {displayNickname}
                  </span>
                )}, 
                সজ্ঞানে ও সুস্থ মস্তিষ্কে এই মর্মে অঙ্গীকার করিতেছি যে, ২০২৬ সালে আমি নানাবিধ গুরুতর অথচ মজার অপরাধ 
                করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে ক্ষমা প্রার্থনাপূর্বক নিম্নোক্ত শপথসমূহ গ্রহণ করিলাম:
              </p>
            </div>

            {/* Sins & Pledges Sections */}
            <div className="space-y-1.5 text-[9.5px] sm:text-[10.5px] leading-[1.38]">
              {/* Section 1: 2026 Sins */}
              <div
                className="p-1.5 rounded border border-amber-200"
                style={{ backgroundColor: 'rgba(255, 251, 235, 0.95)' }}
              >
                <div className="flex items-center gap-1 font-bold text-amber-950 text-[9.5px] sm:text-[10.5px] mb-1 border-b border-amber-200 pb-0.5">
                  <span className="text-[#b45309]">১.</span>
                  <span>২০২৬ সালের ক্ষমাপ্রার্থনাকৃত অপরাধসমূহ (পাপের খতিয়ান):</span>
                </div>
                {sins.length > 0 ? (
                  <ul className="space-y-1 text-stone-800 pl-0.5">
                    {sins.map((sin, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="font-bold text-amber-800 shrink-0 text-[9px] mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span
                          className="leading-snug break-words"
                          style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                        >
                          {sin}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-[9px] pl-0.5">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৬ সালের ভুলসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Section 2: 2027 Pledges */}
              <div
                className="p-1.5 rounded border border-emerald-200"
                style={{ backgroundColor: 'rgba(236, 253, 245, 0.95)' }}
              >
                <div className="flex items-center gap-1 font-bold text-emerald-950 text-[9.5px] sm:text-[10.5px] mb-1 border-b border-emerald-200 pb-0.5">
                  <span className="text-[#047857]">২.</span>
                  <span>২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথনামা):</span>
                </div>
                {pledges.length > 0 ? (
                  <ul className="space-y-1 text-stone-800 pl-0.5">
                    {pledges.map((pledge, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="font-bold text-emerald-800 shrink-0 text-[9px] mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span
                          className="leading-snug break-words"
                          style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                        >
                          {pledge}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-[9px] pl-0.5">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৭ সালের শপথসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Mandatory Penalty Clause */}
              <div
                className="p-1.5 rounded border border-red-200 text-stone-900 text-[9px] sm:text-[10px] leading-snug"
                style={{
                  backgroundColor: 'rgba(254, 242, 242, 0.95)',
                  overflowWrap: 'anywhere',
                  wordBreak: 'break-word',
                }}
              >
                <span className="font-bold text-red-900">দণ্ডবিধি ও জরিমানা শর্ত: </span>
                <span
                  className="break-words"
                  style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                >
                  {penaltyFeast || 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।'}
                </span>
              </div>
            </div>

            {/* Bottom Row: Witness | Red Seal | Signature (Grid layout with dedicated columns and ZERO overlap) */}
            <div className="mt-3 pt-2 border-t border-stone-300 grid grid-cols-12 gap-1 sm:gap-2 items-center text-[9px] sm:text-[10px]">
              {/* Left Column: Witness (col-span-4) */}
              <div className="col-span-4 min-w-0">
                <div className="h-5 flex items-end">
                  <span className="text-stone-500 text-[8.5px] sm:text-[9px] italic font-serif truncate">
                    (বিবেক ও বন্ধুমহল)
                  </span>
                </div>
                <div className="border-t border-stone-400 pt-0.5 text-stone-600">
                  <p className="font-semibold text-stone-800 text-[9px] sm:text-[9.5px] leading-tight truncate">সাক্ষী ও জামিনদার</p>
                  <p className="text-[8px] sm:text-[8.5px] text-stone-500 leading-tight truncate">বিজ্ঞ বন্ধু আদালত</p>
                </div>
              </div>

              {/* Center Column: Dedicated Red Seal (col-span-4, centered, ZERO overlap, NO negative margin) */}
              <div className="col-span-4 flex items-center justify-center min-w-0">
                <div
                  className="w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-full border-[1.5px] border-dashed border-red-600 p-0.5 flex items-center justify-center transform -rotate-6 shrink-0 shadow-xs"
                  style={{ backgroundColor: 'rgba(254, 242, 242, 0.7)' }}
                >
                  <div className="w-full h-full rounded-full border border-red-600 flex flex-col items-center justify-center text-center p-0.5">
                    <span className="text-[5px] sm:text-[6px] font-bold text-red-700 leading-none">
                      ★ গণ আদালত ★
                    </span>
                    <span className="text-[6.5px] sm:text-[7.5px] font-extrabold text-red-600 leading-tight my-0.5">
                      সত্যায়িত ও<br />অনুমোদিত
                    </span>
                    <span className="text-[5px] sm:text-[6px] font-mono text-red-700 font-bold leading-none">
                      ২০২৬-২০২৭
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Signature (col-span-4, right aligned) */}
              <div className="col-span-4 text-right min-w-0">
                <div className="h-5 flex items-end justify-end">
                  <span
                    className="text-emerald-900 font-bold font-serif text-[10.5px] sm:text-[11.5px] border-b border-emerald-800 pb-0.5 truncate max-w-full"
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                  >
                    {displayName || 'স্বাক্ষর'}
                  </span>
                </div>
                <div className="border-t border-stone-400 pt-0.5 text-stone-600">
                  <p className="font-semibold text-stone-800 text-[9px] sm:text-[9.5px] leading-tight truncate">হলফকারীর স্বাক্ষর</p>
                  <p
                    className="text-[8px] sm:text-[8.5px] text-stone-500 leading-tight truncate"
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                  >
                    {displayNickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত'}
                  </p>
                </div>
              </div>
            </div>

            {/* Authentic Slogan from Reference Image at Bottom */}
            <div className="mt-2 pt-1.5 border-t border-stone-300 text-center">
              <p className="text-[9.5px] sm:text-[10.5px] font-semibold text-stone-700 font-bengali-serif italic">
                “দেশপ্রেমের শপথ নিন, দুর্নীতিকে বিদায় দিন”
              </p>
            </div>

            {/* Bottom App Watermark */}
            <div className="mt-1 text-center text-[8.5px] sm:text-[9px] text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-0.5 opacity-80">
              <span>গণ-মজা ও অঙ্গীকার দলিল • ২০২৬-২০২৭</span>
              <span className="font-mono text-emerald-800 font-semibold">{appUrl}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

StampPaper.displayName = 'StampPaper';
