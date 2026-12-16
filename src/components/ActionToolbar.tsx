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
  MessageCircle,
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
  appUrl = typeof window !== 'undefined' ? window.location.href : '',
}: ActionToolbarProps) {
  const [copied, setCopied] = useState(false);
  const [modalResult, setModalResult] = useState<ExportResult | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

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
      setStatusMessage('ফেসবুক ক্যাপশন সফলভাবে কপি হয়েছে!');
      setTimeout(() => {
        setCopied(false);
        setStatusMessage(null);
      }, 3500);
    } catch (err) {
      console.error('Failed to copy caption:', err);
    }
  };

  // Big Download Click
  const handleDownloadClick = async () => {
    const result = await onDownload();
    if (result && result.success) {
      setModalResult(result);
      setShowShareModal(true);
    }
  };

  // Direct Share to Facebook Button
  const handleDirectFacebookShare = async () => {
    // 1. Copy caption first so user has it ready
    await handleCopyCaption();

    // 2. Generate stamp if not already generated
    let result = modalResult;
    if (!result || !result.blob) {
      result = await onDownload();
      if (result && result.success) {
        setModalResult(result);
      }
    }

    // 3. Try native Web Share with file on supported devices (Android/iOS)
    if (result && result.file && navigator.canShare && navigator.canShare({ files: [result.file] })) {
      try {
        await navigator.share({
          files: [result.file],
          title: '২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র',
          text: shareCaption,
        });
        return;
      } catch (e) {
        console.log('Native file share canceled or unsupported:', e);
      }
    }

    // 4. Open modal showing instructions and direct Facebook launch button
    if (result && result.success) {
      setShowShareModal(true);
    }
  };

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    appUrl || (typeof window !== 'undefined' ? window.location.href : '')
  )}&quote=${encodeURIComponent(shareCaption)}`;

  return (
    <>
      <div className="space-y-4">
        {/* Status Toast Banner if copied */}
        {statusMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Primary Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 1. Big Download Button */}
          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={isDownloading}
            className="w-full py-3.5 px-5 bg-[#065f46] hover:bg-[#047857] active:scale-[0.98] text-[#fdf8e7] font-bold text-base rounded-2xl shadow-lg shadow-emerald-950/15 flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                <span>স্ট্যাম্প তৈরি হচ্ছে...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5 text-amber-300" />
                <span>স্ট্যাম্প ডাউনলোড করুন (PNG)</span>
              </>
            )}
          </button>

          {/* 2. Direct Facebook Post Button */}
          <button
            type="button"
            onClick={handleDirectFacebookShare}
            disabled={isDownloading}
            className="w-full py-3.5 px-5 bg-[#1877F2] hover:bg-[#166fe5] active:scale-[0.98] text-white font-bold text-base rounded-2xl shadow-lg shadow-blue-900/15 flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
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
                <span>ফেসবুকে সরাসরি পোস্ট করুন</span>
              </>
            )}
          </button>
        </div>

        {/* Secondary Row: Copy Caption & Edit Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Copy Caption */}
          <button
            type="button"
            onClick={handleCopyCaption}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer border ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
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
                <span>ফেসবুক ক্যাপশন কপি করুন</span>
              </>
            )}
          </button>

          {/* Edit Form */}
          <button
            type="button"
            onClick={onEdit}
            className="w-full py-3 px-4 rounded-xl font-semibold text-sm text-stone-700 hover:text-stone-900 bg-stone-200/80 hover:bg-stone-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Edit3 className="w-4 h-4 text-stone-600" />
            <span>আবার তথ্য এডিট করুন</span>
          </button>
        </div>

        {/* Ready-to-copy Caption Box Preview */}
        <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200 text-xs text-stone-600 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-stone-700">
            <span>পোস্ট করার জন্য রেডিমেড ক্যাপশন:</span>
            {copied && <span className="text-emerald-600">ক্লিপবোর্ডে কপি হয়েছে</span>}
          </div>
          <p className="whitespace-pre-line text-stone-800 leading-relaxed font-sans bg-white p-2.5 rounded-lg border border-stone-200/70 select-all">
            {shareCaption}
          </p>
        </div>
      </div>

      {/* Complete Download & Facebook Posting Modal */}
      {showShareModal && modalResult && modalResult.dataUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-stone-300">
            {/* Modal Header */}
            <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-stone-900 text-base sm:text-lg">
                  স্ট্যাম্প ডাউনলোড ও ফেসবুকে শেয়ার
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
            <div className="p-4 overflow-y-auto flex-1 bg-stone-100 flex flex-col items-center space-y-3.5">
              {/* Image Preview */}
              <div className="rounded-xl overflow-hidden shadow-md border border-stone-300 max-w-full bg-[#fbf8ee]">
                <img
                  src={modalResult.dataUrl}
                  alt="ডাউনলোডকৃত ১০০ টাকার স্ট্যাম্প"
                  className="w-full h-auto block select-auto pointer-events-auto"
                />
              </div>

              {/* Facebook Posting Guide Box */}
              <div className="w-full bg-blue-50/90 border border-blue-200 p-3.5 rounded-2xl text-xs text-blue-950 space-y-2">
                <div className="font-bold flex items-center gap-1.5 text-blue-900 text-sm">
                  <svg className="w-4 h-4 fill-current text-blue-600" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>ফেসবুকে পোস্ট করার ৩টি সহজ ধাপ:</span>
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-stone-800">
                  <li>
                    নিচের <strong>"গ্যালারিতে সেভ করুন"</strong> বাটনে ক্লিক করে ছবিটি ফোনে রাখুন (বা ছবির উপর চেপে ধরে সেভ করুন)।
                  </li>
                  <li>
                    ক্যাপশনটি স্বয়ংক্রিয়ভাবে কপি করা হয়েছে!
                  </li>
                  <li>
                    নিচের <strong>"ফেসবুক ওপেন করুন"</strong> বাটনে ট্যাপ করে ছবি যোগ করুন এবং ক্যাপশন পেস্ট করে পোস্ট করে দিন!
                  </li>
                </ol>
              </div>

              {/* Mobile Tip */}
              <div className="w-full p-2.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
                <Smartphone className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>মোবাইল টিপ:</strong> ছবির উপর ২ সেকেন্ড আঙুল দিয়ে চেপে ধরলে <strong>'Download image'</strong> বা <strong>'Save image'</strong> অপশন চলে আসবে।
                </p>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 border-t border-stone-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-2.5">
              {/* Direct Save Button */}
              <a
                href={modalResult.dataUrl}
                download="affidavit-2026-2027.png"
                className="w-full sm:w-auto px-5 py-2.5 bg-[#065f46] hover:bg-[#047857] text-[#fdf8e7] font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>গ্যালারিতে সেভ করুন (PNG)</span>
              </a>

              {/* Direct Facebook Link */}
              <a
                href="https://m.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopyCaption}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>ফেসবুক ওপেন করুন (Open FB)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
