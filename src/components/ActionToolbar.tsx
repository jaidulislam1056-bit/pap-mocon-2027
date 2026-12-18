import React, { useState } from 'react';
import {
  Download,
  Copy,
  Check,
  Edit3,
  Share2,
  Loader2,
  X,
  Smartphone,
  ExternalLink,
  Info,
} from 'lucide-react';
import { ExportResult } from '../utils/exportImage';

interface ActionToolbarProps {
  onDownload: () => Promise<ExportResult | null>;
  isDownloading: boolean;
  onEdit: () => void;
  shareCaption: string;
  appUrl?: string;
}

export function ActionToolbar({
  onDownload,
  isDownloading,
  onEdit,
  shareCaption,
  appUrl = 'https://papmocon2027.vercel.app',
}: ActionToolbarProps) {
  const [copied, setCopied] = useState(false);
  const [modalResult, setModalResult] = useState<ExportResult | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  const showToast = (message: string, isError = false, duration = 4000) => {
    setToast({ message, isError });
    setTimeout(() => setToast(null), duration);
  };

  // Copy caption helper
  const handleCopyCaption = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareCaption);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareCaption;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      showToast('ফেসবুক ক্যাপশন সফলভাবে কপি হয়েছে!');
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy caption:', err);
    }
  };

  // Direct Download JPG button
  const handleDownloadClick = async () => {
    const result = await onDownload();
    if (result && result.success) {
      setModalResult(result);
      setShowShareModal(true);
      showToast('JPG সেভ হয়েছে! ফোনের Gallery / Downloads ফোল্ডারে পাবেন।', false, 5000);
    } else {
      showToast(result?.error || 'ডাউনলোডে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।', true, 4500);
    }
  };

  // Direct Share to Facebook Button
  const handleDirectFacebookShare = async () => {
    await handleCopyCaption();

    let result = modalResult;
    if (!result || !result.file) {
      result = await onDownload();
      if (result && result.success) {
        setModalResult(result);
      }
    }

    if (result && result.file && navigator.canShare && navigator.canShare({ files: [result.file] })) {
      try {
        await navigator.share({
          files: [result.file],
          title: '২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র',
          text: shareCaption,
        });
        return;
      } catch (e) {
        console.log('Native file share dismissed or unsupported:', e);
      }
    }

    showToast('JPG সেভ ও ক্যাপশন কপি হয়েছে—এখন ফেসবুকে গিয়ে ছবিটি দিয়ে পোস্ট করুন!', false, 5000);
    if (result && result.success) {
      setShowShareModal(true);
    }
  };

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    appUrl
  )}&quote=${encodeURIComponent(shareCaption)}`;

  return (
    <>
      <div className="space-y-3.5">
        {/* Status Toast Banner */}
        {toast && (
          <div
            className={`p-3 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 animate-fadeIn shadow-xs border ${
              toast.isError
                ? 'bg-red-50 border-red-300 text-red-900'
                : 'bg-emerald-50 border-emerald-300 text-emerald-900'
            }`}
          >
            {toast.isError ? (
              <span className="w-2 h-2 rounded-full bg-red-600 shrink-0"></span>
            ) : (
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        {/* Primary Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 1. Download as JPG (Save to Gallery) */}
          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={isDownloading}
            className="w-full py-3.5 px-4 bg-[#065f46] hover:bg-[#047857] active:scale-[0.98] text-[#fdf8e7] font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-emerald-950/15 flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                <span>JPG তৈরি হচ্ছে...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5 text-amber-300" />
                <span>JPG সেভ করুন (Gallery)</span>
              </>
            )}
          </button>

          {/* 2. Direct Facebook Share Button */}
          <button
            type="button"
            onClick={handleDirectFacebookShare}
            disabled={isDownloading}
            className="w-full py-3.5 px-4 bg-[#1877F2] hover:bg-[#166fe5] active:scale-[0.98] text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-blue-900/15 flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white" />
                <span>প্রস্তুত হচ্ছে...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>ফেসবুকে শেয়ার করুন</span>
              </>
            )}
          </button>
        </div>

        {/* Helpful Note Below Buttons as requested */}
        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-stone-600 bg-stone-100/90 border border-stone-200/80 px-3 py-2 rounded-xl">
          <Info className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>ডাউনলোডের পর ফোনের <strong>Downloads / Gallery</strong> ফোল্ডারে ৯০০ × ১৩৫০ সাইজের শার্প JPG ছবিটি পাবেন।</span>
        </div>

        {/* Secondary Row: Copy Caption & Edit Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
          {/* Copy Caption */}
          <button
            type="button"
            onClick={handleCopyCaption}
            className={`w-full py-2.5 px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer border ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-300 shadow-xs'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-100" />
                <span>ক্যাপশন কপি হয়েছে! 🎉</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-emerald-700" />
                <span>ক্যাপশন কপি করুন</span>
              </>
            )}
          </button>

          {/* Edit Form */}
          <button
            type="button"
            onClick={onEdit}
            className="w-full py-2.5 px-3.5 rounded-xl font-semibold text-xs sm:text-sm text-stone-700 hover:text-stone-900 bg-stone-200/80 hover:bg-stone-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Edit3 className="w-4 h-4 text-stone-600" />
            <span>আবার তথ্য এডিট করুন</span>
          </button>
        </div>

        {/* Ready-to-copy Caption Box Preview */}
        <div className="bg-stone-50 rounded-xl p-3 border border-stone-200 text-xs text-stone-600 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-stone-700">
            <span>পোস্ট করার জন্য তৈরি ক্যাপশন:</span>
            {copied && <span className="text-emerald-600">ক্লিপবোর্ডে কপি হয়েছে</span>}
          </div>
          <p className="whitespace-pre-line text-stone-800 leading-relaxed font-sans bg-white p-2 rounded-lg border border-stone-200 select-all text-[11px] sm:text-xs">
            {shareCaption}
          </p>
        </div>
      </div>

      {/* Complete Download & Facebook Posting Modal */}
      {showShareModal && modalResult && modalResult.dataUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-stone-300">
            {/* Modal Header */}
            <div className="p-3.5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                  স্ট্যাম্প JPG প্রস্তুত!
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-200 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-3.5 overflow-y-auto flex-1 bg-stone-100 flex flex-col items-center space-y-3">
              {/* Image Preview */}
              <div className="rounded-xl overflow-hidden shadow-md border border-stone-300 max-w-full bg-[#fdf8e7]">
                <img
                  src={modalResult.dataUrl}
                  alt="2026-2027-stamp.jpg"
                  className="w-full h-auto block select-auto pointer-events-auto"
                />
              </div>

              {/* Facebook Posting Guide Box */}
              <div className="w-full bg-blue-50 border border-blue-200 p-3 rounded-2xl text-[11px] text-blue-950 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-blue-900 text-xs">
                  <svg className="w-3.5 h-3.5 fill-current text-blue-600" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>ফেসবুকে সহজে পোস্ট করুন:</span>
                </div>
                <ol className="list-decimal pl-3.5 space-y-1 text-stone-800">
                  <li>
                    নিচের <strong>"JPG ডাউনলোড করুন"</strong> বাটনে ক্লিক করে ছবিটি ফোনে রাখুন (বা ছবির উপর চেপে ধরে সেভ করুন)।
                  </li>
                  <li>
                    ক্যাপশনটি স্বয়ংক্রিয়ভাবে কপি করা হয়েছে!
                  </li>
                  <li>
                    নিচের <strong>"ফেসবুক খুলুন"</strong> বাটনে ট্যাপ করে ছবিটি সিলেক্ট করুন এবং ক্যাপশন পেস্ট করে দিন!
                  </li>
                </ol>
              </div>

              {/* Mobile Tip */}
              <div className="w-full p-2.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-1.5 text-[10.5px] text-amber-900">
                <Smartphone className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>টিপ:</strong> ছবির উপর ২ সেকেন্ড আঙুল চেপে ধরলে <strong>'Download image'</strong> বা <strong>'Save image'</strong> অপশন চলে আসবে।
                </p>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-3.5 border-t border-stone-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-2">
              {/* Direct Save Button */}
              <a
                href={modalResult.dataUrl}
                download="papmocon-2027-stamp.jpg"
                className="w-full sm:w-auto px-4 py-2.5 bg-[#065f46] hover:bg-[#047857] text-[#fdf8e7] font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>JPG ডাউনলোড করুন</span>
              </a>

              {/* Direct Facebook Link */}
              <a
                href={facebookShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopyCaption}
                className="w-full sm:w-auto px-4 py-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>ফেসবুক খুলুন</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
