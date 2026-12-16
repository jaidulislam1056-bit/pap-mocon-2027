import React, { forwardRef } from 'react';
import { toBengaliNumber } from '../utils/bengaliNumerals';
import { STAMP_HEADER_BASE64 } from '../assets/stampHeaderBase64';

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
      appUrl = 'papmocon2027.vercel.app',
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
        className="relative w-full max-w-[420px] sm:max-w-[540px] mx-auto p-3.5 sm:p-5 text-stone-900 shadow-xl select-none"
        style={{
          boxSizing: 'border-box',
          fontFamily: "'Tiro Bangla', 'Hind Siliguri', serif",
          backgroundColor: '#fdf8e7',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.7) 0%, rgba(247, 239, 219, 0.5) 100%),
            radial-gradient(rgba(6, 95, 70, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 12px 12px',
        }}
      >
        {/* Outer Classic Double Green/Gold Stamp Border */}
        <div className="border-[2.5px] border-[#065f46] p-1 rounded-xs" style={{ backgroundColor: '#fdf8e7' }}>
          <div className="border-[1.5px] border-[#047857] p-2.5 sm:p-4 relative" style={{ backgroundColor: '#fdf8e7' }}>
            {/* Corner Ornaments */}
            <div className="absolute top-1 left-1.5 text-[#065f46] text-[10px] font-bold leading-none select-none">❖</div>
            <div className="absolute top-1 right-1.5 text-[#065f46] text-[10px] font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-1 left-1.5 text-[#065f46] text-[10px] font-bold leading-none select-none">❖</div>
            <div className="absolute bottom-1 right-1.5 text-[#065f46] text-[10px] font-bold leading-none select-none">❖</div>

            {/* Official 100-Taka Bangladesh Non-Judicial Stamp Header Artwork */}
            <div className="mb-2 rounded overflow-hidden border border-[#065f46] shadow-xs bg-[#eef7f2]">
              <img
                src={STAMP_HEADER_BASE64}
                alt="১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প (BDT 100)"
                className="w-full h-auto object-cover max-h-[125px] sm:max-h-[160px] block"
                loading="eager"
              />
            </div>

            {/* Sub-header Legal Banner */}
            <div className="bg-[#065f46] text-[#fdf8e7] px-2.5 py-1 rounded text-center mb-2">
              <div className="text-[9.5px] sm:text-[11px] tracking-wider uppercase font-medium">
                গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প
              </div>
            </div>

            {/* Metadata Row: Serial Number & Date */}
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#065f46] font-semibold pb-1.5 border-b border-[#065f46] mb-2 px-0.5">
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">দলিল নং:</span>
                <span className="font-mono bg-emerald-50 text-emerald-900 px-1 py-0.5 rounded border border-emerald-300 text-[9.5px] sm:text-[10.5px]">
                  {serialNumber}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-sans font-normal">তারিখ:</span>
                <span className="text-stone-900 font-bold">{dateBengali}</span>
              </div>
            </div>

            {/* Document Main Title */}
            <div className="text-center my-2">
              <h1 className="text-sm sm:text-lg font-bold text-[#065f46] tracking-tight border-b-2 border-[#065f46] inline-block pb-0.5">
                ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
              </h1>
              <p className="text-[10px] sm:text-[11px] text-stone-600 mt-0.5 italic">
                (বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)
              </p>
            </div>

            {/* Formal Legal Preamble */}
            <div
              className="text-[11px] sm:text-xs leading-[1.45] text-stone-800 text-justify mb-2.5 p-2 sm:p-2.5 rounded border border-stone-200"
              style={{ backgroundColor: 'rgba(250, 250, 249, 0.9)' }}
            >
              <p>
                আমি,{' '}
                {hasName ? (
                  <strong className="text-stone-950 font-bold underline decoration-[#065f46] underline-offset-2">
                    {displayName}
                  </strong>
                ) : (
                  <span className="text-stone-400 font-normal italic border-b border-dashed border-stone-400 px-1.5">
                    [এখানে আপনার নাম প্রদর্শিত হবে]
                  </span>
                )}{' '}
                {displayNickname && <span className="font-medium text-[#047857]">{displayNickname}</span>}, 
                সজ্ঞানে ও সুস্থ মস্তিষ্কে এই মর্মে স্বীকার করিতেছি যে, ২০২৬ সালে আমি নানাবিধ গুরুতর অথচ মজার অপরাধ 
                করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে ক্ষমা প্রার্থনাপূর্বক নিম্নোক্ত শপথসমূহ গ্রহণ করিলাম:
              </p>
            </div>

            {/* Sins & Pledges Sections */}
            <div className="space-y-2 text-[10.5px] sm:text-[11.5px] leading-[1.4]">
              {/* Section 1: 2026 Sins */}
              <div
                className="p-2 sm:p-2.5 rounded-lg border border-amber-200"
                style={{ backgroundColor: 'rgba(255, 251, 235, 0.9)' }}
              >
                <div className="flex items-center gap-1 font-bold text-amber-950 text-[10.5px] sm:text-[11.5px] mb-1.5 border-b border-amber-200 pb-0.5">
                  <span className="text-[#b45309]">১.</span>
                  <span>২০২৬ সালের ক্ষমাপ্রার্থনাকৃত অপরাধসমূহ (পাপের তালিকা):</span>
                </div>
                {sins.length > 0 ? (
                  <ul className="space-y-1 text-stone-800 pl-0.5">
                    {sins.map((sin, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="font-bold text-amber-800 shrink-0 text-[10px] mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span className="leading-snug">{sin}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-[10px] pl-1">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৬ সালের ভুলসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Section 2: 2027 Pledges */}
              <div
                className="p-2 sm:p-2.5 rounded-lg border border-emerald-200"
                style={{ backgroundColor: 'rgba(236, 253, 245, 0.9)' }}
              >
                <div className="flex items-center gap-1 font-bold text-emerald-950 text-[10.5px] sm:text-[11.5px] mb-1.5 border-b border-emerald-200 pb-0.5">
                  <span className="text-[#047857]">২.</span>
                  <span>২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথসমূহ):</span>
                </div>
                {pledges.length > 0 ? (
                  <ul className="space-y-1 text-stone-800 pl-0.5">
                    {pledges.map((pledge, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="font-bold text-emerald-800 shrink-0 text-[10px] mt-0.5">
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span className="leading-snug">{pledge}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-stone-500 italic text-[10px] pl-1">
                    (বাম পাশের তালিকা থেকে আপনার ২০২৭ সালের শপথসমূহ নির্বাচন করুন)
                  </p>
                )}
              </div>

              {/* Mandatory Penalty Clause */}
              <div
                className="p-2 rounded-lg border border-red-200 text-stone-900 text-[10px] sm:text-[11px] leading-snug"
                style={{ backgroundColor: 'rgba(254, 242, 242, 0.9)' }}
              >
                <span className="font-bold text-red-900">দণ্ডবিধি ও জরিমানা শর্ত: </span>
                <span>
                  {penaltyFeast || 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।'}
                </span>
              </div>
            </div>

            {/* Official Ratification Seal and Signatures Footer */}
            <div className="mt-4 pt-2 border-t border-stone-300 relative">
              {/* Circular Red Official Seal Stamp (Compact: 68px x 68px) */}
              <div
                className="absolute right-3 sm:right-8 -top-5 sm:-top-6 z-10 select-none pointer-events-none transform -rotate-12"
                style={{ filter: 'drop-shadow(0 2px 3px rgba(220, 38, 38, 0.25))' }}
              >
                <div
                  className="w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-full border-[2px] border-dashed border-red-600 p-0.5 flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(254, 242, 242, 0.45)' }}
                >
                  <div className="w-full h-full rounded-full border-[1.5px] border-red-600 flex flex-col items-center justify-center text-center p-0.5">
                    <span className="text-[6.5px] sm:text-[7.5px] font-bold text-red-700 tracking-wider">
                      ★ গণ আদালত ★
                    </span>
                    <span className="text-[8px] sm:text-[9.5px] font-extrabold text-red-600 leading-tight">
                      সত্যায়িত ও<br />অনুমোদিত
                    </span>
                    <span className="text-[6.5px] sm:text-[7.5px] font-mono text-red-700 font-bold mt-0.5">
                      ২০২৬-২০২৭
                    </span>
                  </div>
                </div>
              </div>

              {/* Signatures Area */}
              <div className="grid grid-cols-2 gap-3 text-[10px] sm:text-[11px] mt-2 pt-1">
                <div>
                  <div className="h-7 flex items-end">
                    <span className="text-stone-500 text-[10px] italic tracking-wider font-serif">
                      (বিবেক ও বন্ধুমহল)
                    </span>
                  </div>
                  <div className="border-t border-stone-400 pt-0.5 text-stone-600">
                    <p className="font-semibold text-stone-800 text-[10px] sm:text-[11px]">সাক্ষী ও জামিনদার</p>
                    <p className="text-[9px] text-stone-500">বিজ্ঞ বন্ধু আদালত</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="h-7 flex items-end justify-end">
                    <span className="text-emerald-900 font-bold font-serif text-xs tracking-wide border-b border-emerald-800 pb-0.5">
                      {displayName || 'স্বাক্ষর'}
                    </span>
                  </div>
                  <div className="border-t border-stone-400 pt-0.5 text-stone-600">
                    <p className="font-semibold text-stone-800 text-[10px] sm:text-[11px]">হলফকারী / অপরাধীর স্বাক্ষর</p>
                    <p className="text-[9px] text-stone-500">
                      {displayNickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom App Watermark */}
            <div className="mt-3 pt-1.5 border-t border-stone-200 text-center text-[9px] sm:text-[10px] text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-1">
              <span>গণ-মজা ও অঙ্গীকার দলিল • ২০২৬-২০২৭</span>
              <span className="font-mono text-emerald-800 opacity-90 font-semibold">{appUrl}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

StampPaper.displayName = 'StampPaper';
