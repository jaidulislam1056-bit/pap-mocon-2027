import React, { useState } from 'react';
import { Coffee, Copy, Check, Heart, Sparkles, UserCheck } from 'lucide-react';

export function DeveloperSection() {
  const [copied, setCopied] = useState(false);
  const paymentNumber = '01325454784';

  const handleCopyNumber = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(paymentNumber);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = paymentNumber;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy number:', err);
    }
  };

  return (
    <section className="bg-stone-900 text-stone-200 border-t border-stone-800 py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-stone-800/90 border border-stone-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Subtle glow decorative accent */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
            {/* Developer Real Photo Logo */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-emerald-500 via-amber-400 to-emerald-700 p-1 shrink-0 shadow-xl overflow-hidden group">
              <img
                src="/assets/aistudio/my_image_b56a73de.jpeg"
                alt="Jaidul Islam (জাইদুল ইসলাম)"
                className="w-full h-full object-cover rounded-xl"
                loading="eager"
              />
              <div
                className="absolute bottom-1.5 right-1.5 bg-emerald-500 border-2 border-stone-900 w-4 h-4 rounded-full shadow-sm"
                title="Active Developer"
              ></div>
            </div>

            {/* Developer Info & Buy Me a Tea Message */}
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>ডেভেলপার পরিচিতি ও চা খাওয়ার আবদার ☕</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
                  <span>Jaidul Islam</span>
                  <span className="text-xs bg-stone-700 text-stone-300 px-2.5 py-0.5 rounded-full font-normal">
                    (জাইদুল ইসলাম)
                  </span>
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  ক্রিয়েটর ও সফটওয়্যার ডেভেলপার
                </p>
              </div>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                এই অ্যাপ্লিকেশনটি যদি আপনার মুখে একটুখানি হাসি ফুটিয়ে থাকে বা ভালো লেগে থাকে, 
                তবে ডেভেলপারকে এক কাপ চা/কফি খাওয়ার জন্য বিকাশ অথবা নগদে <strong className="text-amber-300">Send Money</strong> করতে পারেন। আপনার ছোট্ট ভালোবাসা নতুন ক্রিয়েটিভ কাজ করার অনেক বড় অনুপ্রেরণা! ❤️
              </p>

              {/* bKash & Nagad Box */}
              <div className="pt-2">
                <div className="bg-stone-900/90 border border-stone-700 p-3.5 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
                  {/* Provider Badges & Number */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      {/* bKash Badge */}
                      <span className="px-2.5 py-1 rounded-lg bg-[#e2136e] text-white text-xs font-bold tracking-tight shadow-xs">
                        বিকাশ
                      </span>
                      {/* Nagad Badge */}
                      <span className="px-2.5 py-1 rounded-lg bg-[#f7941d] text-white text-xs font-bold tracking-tight shadow-xs">
                        নগদ
                      </span>
                    </div>

                    <div className="text-left">
                      <div className="text-xs text-stone-400 font-medium">
                        Personal / Send Money:
                      </div>
                      <div className="font-mono text-base sm:text-lg font-bold text-amber-300 tracking-wider">
                        {paymentNumber}
                      </div>
                    </div>
                  </div>

                  {/* Copy Button */}
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-md ${
                      copied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-white" />
                        <span>নম্বর কপি হয়েছে!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>নম্বর কপি করুন</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet copyright note */}
        <div className="text-center text-xs text-stone-500 pt-6 space-y-1">
          <p>© ২০২৬-২০২৭ Jaidul Islam • সর্বস্বত্ব সংরক্ষিত</p>
          <p className="text-[11px] text-stone-600">
            সম্পূর্ণ নিরাপদ ও ক্লায়েন্ট-সাইড প্রযুক্তি দ্বারা চালিত। কোনো তথ্য সার্ভারে সংরক্ষণ করা হয় না।
          </p>
        </div>
      </div>
    </section>
  );
}
