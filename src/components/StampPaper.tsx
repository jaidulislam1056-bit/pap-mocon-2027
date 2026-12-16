import React, { forwardRef } from 'react';
import { toBengaliNumber } from '../utils/bengaliNumerals';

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
      appUrl = typeof window !== 'undefined' ? window.location.host : '2026-sins.web.app',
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
        className="relative w-full max-w-[620px] mx-auto p-4 sm:p-7 bg-[#fbf8ee] text-stone-900 shadow-xl select-none"
        style={{
          boxSizing: 'border-box',
          fontFamily: "'Tiro Bangla', 'Hind Siliguri', serif",
          backgroundColor: '#fbf8ee',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.7) 0%, rgba(247, 239, 219, 0.5) 100%),
            radial-gradient(#065f4608 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 14px 14px',
        }}
      >
        {/* Outer Classic Double Green/Gold Stamp Border */}
        <div className="border-[3px] border-[#065f46] p-1 rounded-xs bg-[#fbf8ee]">
          <div className="border-[1.5px] border-[#047857] p-3 sm:p-5 relative bg-[#fbf8ee]">
            {/* Corner Ornaments */}
            <div className="absolute top-1 left-1.5 text-[#065f46] text-xs font-bold leading-none select-none">❖</div>
            <div className="absolute top-1 right-1.5 text-[#065f46] text-xs font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-1 left-1.5 text-[#065f46] text-xs font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-1 right-1.5 text-[#065f46] text-xs font-bold leading-none select-none">❖</div>

            {/* Official 100-Taka Bangladesh Non-Judicial Stamp Header Artwork */}
            <div className="mb-3 rounded overflow-hidden border border-[#065f46]/30 shadow-xs bg-[#eef7f2]">
              <img
                src="/src/assets/images/bangladesh_stamp_header_bdt_1797436557278.jpg"
                alt="১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প"
                className="w-full h-auto object-cover max-h-[175px] sm:max-h-[210px] block"
                crossOrigin="anonymous"
                loading="eager"
              />
            </div>

            {/* Sub-header Legal Banner */}
            <div className="bg-[#065f46] text-[#fbf8ee] px-3 py-1.5 rounded text-center mb-3">
              <div className="text-[11px] sm:text-xs tracking-wider uppercase font-medium">
                গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প
              </div>
            </div>

            {/* Metadata Row: Serial Number & Date */}
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#065f46] font-semibold pb-2 border-b border-[#065f46]/30 mb-3 px-1">
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">দলিল নং:</span>
                <span className="font-mono bg-emerald-50 text-emerald-900 px-1.5 py-0.5 rounded border border-emerald-300">
                  {serialNumber}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">তারিখ:</span>
                <span className="text-stone-900 font-bold">{dateBengali}</span>
              </div>
            </div>

            {/* Document Main Title */}
            <div className="text-center my-3">
              <h1 className="text-lg sm:text-2xl font-bold text-[#065f46] tracking-tight border-b-2 border-[#065f46]/30 inline-block pb-1">
                ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
              </h1>
              <p className="text-[11px] sm:text-xs text-stone-600 mt-1 italic">
                (বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)
              </p>
            </div>

            {/* Formal Legal Preamble */}
            <div className="text-[13px] sm:text-[14px] leading-relaxed text-stone-800 text-justify mb-4 bg-stone-50/70 p-2.5 sm:p-3 rounded border border-stone-200">
              <p>
                আমি,{' '}
                {hasName ? (
                  <strong className="text-stone-950 font-bold underline decoration-[#065f46] underline-offset-2">
                    {displayName}
                  </strong>
                ) : (
                  <span className="text-stone-400 font-normal italic border-b border-dashed border-stone-400 px-2">
                    [এখানে আপনার নাম প্রদর্শিত হবে]
                  </span>
                )}{' '}
                {displayNickname && <span className="font-medium text-[#047857]">{displayNickname}</span>}, 
                সজ্ঞানে, সুস্থ মস্তিষ্কে এবং বন্ধুদের বিনা প্ররোচনায় এই মর্মে হলফপূর্বক স্বীকার করিতেছি যে, ফেলে আসা ২০২৬ সালে 
                আমি নানাবিধ গুরুতর অথচ বাস্তবসম্মত ভুল ও পাপ সংঘটন করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে উক্ত অপরাধের 
                জন্য ক্ষমা প্রার্থনাপূর্বক ভবিষ্যৎ সংশোধনের লক্ষ্যে নিম্নলিখিত শপথসমূহ গ্রহণ করিলাম:
              </p>
            </div>

            {/* Sins & Pledges Sections */}
            <div className="space-y-3.5 text-xs sm:text-sm">
              {/* Section 1: 2026 Sins */}
              <div className="bg-amber-50/80 p-3 rounded-lg border border-amber-200">
                <div className="flex items-center gap-1.5 font-bold text-amber-950 text-xs sm:text-sm mb-2 border-b border-amber-200 pb-1">
                  <span className="text-[#b45309]">১.</span>
                  <span>২০২৬ সালের ক্ষমাপ্রার্থনাকৃত পাপসমূহ (ভুল ও অপরাধের খতিয়ান):</span>
                </div>
                {sins.length > 0 ? (
                  <ul className="space-y-1.5 text-stone-800 pl-1">
                    {sins.map((sin, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-amber-800 shrink-0 text-xs mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span className="leading-tight">{sin}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-xs pl-2">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৬ সালের ভুলসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Section 2: 2027 Pledges */}
              <div className="bg-emerald-50/80 p-3 rounded-lg border border-emerald-200">
                <div className="flex items-center gap-1.5 font-bold text-emerald-950 text-xs sm:text-sm mb-2 border-b border-emerald-200 pb-1">
                  <span className="text-[#047857]">২.</span>
                  <span>২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথসমূহ):</span>
                </div>
                {pledges.length > 0 ? (
                  <ul className="space-y-1.5 text-stone-800 pl-1">
                    {pledges.map((pledge, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-emerald-800 shrink-0 text-xs mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span className="leading-tight">{pledge}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-xs pl-2">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৭ সালের শপথসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Mandatory Penalty Clause */}
              <div className="bg-red-50/80 p-2.5 rounded-lg border border-red-200 text-stone-900 text-xs sm:text-[13px] leading-snug">
                <span className="font-bold text-red-900">দণ্ডবিধি ও খেসারত শর্ত: </span>
                <span>
                  {penaltyFeast || 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।'}
                </span>
              </div>
            </div>

            {/* Official Ratification Seal and Signatures Footer */}
            <div className="mt-5 pt-2 border-t border-stone-300 relative">
              {/* Circular Red Official Seal Stamp (Positioned Overlapping) */}
              <div
                className="absolute right-4 sm:right-12 -top-5 sm:-top-6 z-10 select-none pointer-events-none transform -rotate-12"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(220, 38, 38, 0.25))' }}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[2.5px] border-dashed border-red-600 p-1 flex items-center justify-center bg-red-50/30">
                  <div className="w-full h-full rounded-full border-2 border-red-600 flex flex-col items-center justify-center text-center p-1">
                    <span className="text-[7px] sm:text-[8px] font-bold text-red-700 tracking-wider">
                      ★ গণ আদালত ★
                    </span>
                    <span className="text-[9px] sm:text-[11px] font-extrabold text-red-600 leading-tight">
                      সত্যায়িত ও<br />অনুমোদিত
                    </span>
                    <span className="text-[7px] sm:text-[8px] font-mono text-red-700 font-bold mt-0.5">
                      ২০২৬-২০২৭
                    </span>
                  </div>
                </div>
              </div>

              {/* Signatures Area */}
              <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm mt-3 pt-2">
                <div>
                  <div className="h-9 flex items-end">
                    <span className="text-stone-500 text-xs italic tracking-wider font-serif">
                      (বিবেক ও বন্ধুমহল)
                    </span>
                  </div>
                  <div className="border-t border-stone-400 pt-1 text-stone-600">
                    <p className="font-semibold text-stone-800 text-[11px] sm:text-xs">সাক্ষী ও জামিনদার</p>
                    <p className="text-[10px] sm:text-[11px] text-stone-500">বিজ্ঞ বন্ধু আদালত</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="h-9 flex items-end justify-end">
                    <span className="text-emerald-900 font-bold font-serif text-sm tracking-wide border-b border-emerald-800/40 pb-0.5">
                      {displayName || 'স্বাক্ষর'}
                    </span>
                  </div>
                  <div className="border-t border-stone-400 pt-1 text-stone-600">
                    <p className="font-semibold text-stone-800 text-[11px] sm:text-xs">হলফকারী / অপরাধীর স্বাক্ষর</p>
                    <p className="text-[10px] sm:text-[11px] text-stone-500">
                      {displayNickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom App Watermark */}
            <div className="mt-4 pt-2 border-t border-stone-200 text-center text-[10px] text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-1">
              <span>গণ-মজা ও অঙ্গীকার প্ল্যাটফর্ম • ২০২৬-২০২৭</span>
              <span className="font-mono text-emerald-800 opacity-80">{appUrl}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

StampPaper.displayName = 'StampPaper';
