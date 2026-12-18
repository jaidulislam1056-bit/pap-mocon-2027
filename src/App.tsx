import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  DEFAULT_SINS,
  DEFAULT_PLEDGES,
  PENALTY_FEASTS,
  getShareCaption,
} from './data/defaultOptions';
import {
  toBengaliNumber,
  getBengaliCurrentDate,
} from './utils/bengaliNumerals';
import { StampPaper } from './components/StampPaper';
import { StampPaperHD } from './components/StampPaperHD';
import { StampForm, FormValues } from './components/StampForm';
import { ActionToolbar } from './components/ActionToolbar';
import { DeveloperSection } from './components/DeveloperSection';
import { downloadStampImage } from './utils/exportImage';
import {
  FileText,
  Sparkles,
  Scroll,
  Eye,
  PenTool,
  CheckCircle2,
} from 'lucide-react';

const STORAGE_KEY = 'bangla_affidavit_data_clean_2026';

export default function App() {
  // Random registration number
  const [serialNumber] = useState(() => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    return `REG-2026-${toBengaliNumber(randomDigits)}`;
  });

  // Dynamic Bengali date of stamp creation
  const [dateBengali] = useState(() => getBengaliCurrentDate());

  // Clean initial form state without dummy data
  const [formValues, setFormValues] = useState<FormValues>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // ignore
    }
    return {
      fullName: '',
      nickname: '',
      selectedSins: [],
      customSins: [],
      selectedPledges: [],
      customPledges: [],
      penaltyFeast: PENALTY_FEASTS[0],
    };
  });

  // Mobile active tab: 'form' | 'preview'
  const [activeMobileTab, setActiveMobileTab] = useState<'form' | 'preview'>('form');
  const [isDownloading, setIsDownloading] = useState(false);

  // Screen preview ref and dedicated 1080x1920 (9:16) HD export ref
  const stampRef = useRef<HTMLDivElement>(null);
  const hdStampRef = useRef<HTMLDivElement>(null);
  const previewSectionRef = useRef<HTMLDivElement>(null);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formValues));
    } catch (e) {
      // ignore
    }
  }, [formValues]);

  // Combined list of sins and pledges
  const allSins = [...formValues.selectedSins, ...formValues.customSins];
  const allPledges = [...formValues.selectedPledges, ...formValues.customPledges];

  // Trigger celebratory confetti
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#065f46', '#047857', '#d97706', '#dc2626', '#f59e0b'],
      });
    } catch (e) {
      // ignore
    }
  };

  // Form submission: switch to preview and scroll
  const handleFormSubmit = () => {
    setActiveMobileTab('preview');
    triggerConfetti();

    setTimeout(() => {
      previewSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  // High-reliability 9:16 Full HD download handler
  const handleDownload = async () => {
    // If on mobile form tab, switch to preview
    if (activeMobileTab === 'form') {
      setActiveMobileTab('preview');
      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    // Always prefer the dedicated 1080x1920 (9:16) Full HD node
    const targetElement = hdStampRef.current || stampRef.current;
    if (!targetElement) return null;

    setIsDownloading(true);
    const fileName = '2026-2027-stamp.jpg';

    try {
      // Allow DOM and fonts to settle
      await new Promise((r) => setTimeout(r, 120));

      const result = await downloadStampImage(targetElement, fileName);
      if (result.success) {
        triggerConfetti();
        return result;
      } else {
        console.warn('Download result error:', result.error);
        return result;
      }
    } catch (err) {
      console.error('Download error:', err);
      return null;
    } finally {
      setIsDownloading(false);
    }
  };

  // Facebook share caption with specified live Vercel URL
  const shareCaption = getShareCaption(
    formValues.fullName,
    formValues.nickname,
    allSins.length,
    allPledges.length,
    'https://papmocon2027.vercel.app'
  );

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-stone-900 flex flex-col font-sans selection:bg-emerald-200">
      {/* Universal Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-8 py-3 transition-shadow">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#065f46] text-amber-300 flex items-center justify-center font-bold text-base shadow-xs">
              📜
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold text-[#065f46] tracking-tight whitespace-nowrap block leading-tight">
                পাপ মোচন ও শপথপত্র
              </span>
              <span className="text-[10px] sm:text-xs text-stone-500 font-sans block leading-none">
                ১০০ টাকার ডিজিটাল স্ট্যাম্প • ২০২৬-২০২৭
              </span>
            </div>
          </div>

          {/* Zone 2: Navigation / Info */}
          <div className="hidden md:flex items-center gap-4 text-xs font-medium text-stone-600">
            <span className="flex items-center gap-1.5 bg-emerald-50 text-[#065f46] px-3 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              বর্ষশেষ বিশেষ সংস্করণ ২০২৬
            </span>
            <span className="text-stone-400">·</span>
            <span>১০০% বিনোদনমূলক ও শেয়ারযোগ্য</span>
          </div>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (activeMobileTab === 'form') {
                  handleFormSubmit();
                } else {
                  handleDownload();
                }
              }}
              className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#065f46] hover:bg-[#047857] active:scale-[0.98] rounded-xl shadow-xs transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5"
            >
              {activeMobileTab === 'form' ? (
                <>
                  <Eye className="w-4 h-4 text-amber-300" />
                  <span>প্রিভিউ দেখুন</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 text-amber-300" />
                  <span>JPG সেভ করুন</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Subtitle Banner */}
      <section className="bg-gradient-to-b from-emerald-900 to-[#065f46] text-[#fdf8e7] px-4 py-6 sm:py-8 text-center relative overflow-hidden shadow-inner">
        <div className="max-w-3xl mx-auto space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-emerald-800/80 border border-emerald-500/30 px-3 py-1 rounded-full text-xs text-amber-200 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>বিদায় ২০২৬, স্বাগতম ২০২৭ • বর্ষশেষ হলফনামা</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white font-bengali-serif">
            ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-xl mx-auto leading-relaxed">
            ১০০ টাকার অফিসিয়াল নন-জুডিশিয়াল স্ট্যাম্প পেপারে আপনার ফেলে আসা বছরের সব মজার ভুল 
            স্বীকার করুন এবং নতুন বছরের শপথ নিয়ে বন্ধুদের সাথে শেয়ার করুন!
          </p>
        </div>

        {/* Decorative corner motifs */}
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5 pointer-events-none blur-xl"></div>
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-amber-400/10 pointer-events-none blur-xl"></div>
      </section>

      {/* Mobile Tab Switcher (Visible on mobile screens) */}
      <div className="lg:hidden sticky top-[57px] z-30 bg-stone-100/90 backdrop-blur-md px-4 py-2 border-b border-stone-200">
        <div className="grid grid-cols-2 gap-2 bg-stone-200/80 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveMobileTab('form')}
            className={`py-2 px-3 text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeMobileTab === 'form'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <PenTool className="w-4 h-4 text-emerald-700" />
            <span>১. তথ্য পূরণ করুন</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMobileTab('preview')}
            className={`py-2 px-3 text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeMobileTab === 'preview'
                ? 'bg-[#065f46] text-[#fdf8e7] shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Eye className="w-4 h-4 text-amber-300" />
            <span>২. স্ট্যাম্প প্রিভিউ ({allSins.length + allPledges.length})</span>
          </button>
        </div>
      </div>

      {/* Main Container: Split-view on desktop, tabs on mobile */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Form (Hidden on mobile if 'preview' tab is active) */}
          <div
            className={`lg:col-span-6 xl:col-span-5 ${
              activeMobileTab === 'form' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  হলফনামা পূরণ ফরম
                </h2>
                <p className="text-xs text-stone-500">
                  আপনার আসল নাম ও পছন্দের অপশনগুলো নির্বাচন করুন
                </p>
              </div>
              <span className="text-xs font-mono bg-stone-200 text-stone-700 px-2.5 py-1 rounded-md">
                পাপ: {toBengaliNumber(allSins.length)} | শপথ: {toBengaliNumber(allPledges.length)}
              </span>
            </div>

            <StampForm
              values={formValues}
              onChange={setFormValues}
              onSubmit={handleFormSubmit}
            />
          </div>

          {/* Right Column: Live Stamp Preview */}
          <div
            ref={previewSectionRef}
            className={`lg:col-span-6 xl:col-span-7 space-y-6 ${
              activeMobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Stamp Paper Container Header */}
            <div className="flex items-center justify-between pb-1 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <Scroll className="w-5 h-5 text-[#065f46]" />
                <h2 className="text-lg font-bold text-stone-900">
                  ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প প্রিভিউ
                </h2>
              </div>
              <span className="text-xs text-stone-500 hidden sm:inline-block">
                লাইভ প্রিভিউ • ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প
              </span>
            </div>

            {/* The Actual Non-Judicial Stamp Paper Component for screen display */}
            <div className="overflow-x-auto pb-2 flex justify-center">
              <StampPaper
                ref={stampRef}
                fullName={formValues.fullName}
                nickname={formValues.nickname}
                dateBengali={dateBengali}
                serialNumber={serialNumber}
                sins={allSins}
                pledges={allPledges}
                penaltyFeast={formValues.penaltyFeast}
                appUrl="https://papmocon2027.vercel.app"
              />
            </div>

            {/* Action Toolbar for Download & Share */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-stone-800 font-bold text-sm sm:text-base border-b border-stone-100 pb-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>দলিল সম্পূর্ণ হয়েছে! সংরক্ষণ ও শেয়ার করুন</span>
              </div>

              <ActionToolbar
                onDownload={handleDownload}
                isDownloading={isDownloading}
                onEdit={() => setActiveMobileTab('form')}
                shareCaption={shareCaption}
                appUrl="https://papmocon2027.vercel.app"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Developer Section: Jaidul Islam & Buy Me a Tea */}
      <DeveloperSection />

      {/* Dedicated Off-screen 1080 x 1920 (9:16) Full HD rendering node for saving to gallery */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: '-9999px',
          width: '1080px',
          height: '1920px',
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: -999,
        }}
        aria-hidden="true"
      >
        <StampPaperHD
          ref={hdStampRef}
          fullName={formValues.fullName}
          nickname={formValues.nickname}
          dateBengali={dateBengali}
          serialNumber={serialNumber}
          sins={allSins}
          pledges={allPledges}
          penaltyFeast={formValues.penaltyFeast}
          appUrl="https://papmocon2027.vercel.app"
        />
      </div>
    </div>
  );
}
