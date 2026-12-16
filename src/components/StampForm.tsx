import React, { useState } from 'react';
import {
  DEFAULT_SINS,
  DEFAULT_PLEDGES,
  FUNNY_TITLES,
  PENALTY_FEASTS,
} from '../data/defaultOptions';
import {
  Plus,
  Trash2,
  AlertCircle,
  FileText,
  RotateCcw,
  CheckSquare,
  Flame,
} from 'lucide-react';

export interface FormValues {
  fullName: string;
  nickname: string;
  selectedSins: string[];
  customSins: string[];
  selectedPledges: string[];
  customPledges: string[];
  penaltyFeast: string;
}

interface StampFormProps {
  values: FormValues;
  onChange: (newValues: FormValues) => void;
  onSubmit: () => void;
}

export function StampForm({ values, onChange, onSubmit }: StampFormProps) {
  const [customSinInput, setCustomSinInput] = useState('');
  const [customPledgeInput, setCustomPledgeInput] = useState('');
  const [nameError, setNameError] = useState(false);
  const [showMoreSins, setShowMoreSins] = useState(false);
  const [showMorePledges, setShowMorePledges] = useState(false);

  // Toggle Sin
  const handleToggleSin = (sin: string) => {
    const isSelected = values.selectedSins.includes(sin);
    const updated = isSelected
      ? values.selectedSins.filter((s) => s !== sin)
      : [...values.selectedSins, sin];
    onChange({ ...values, selectedSins: updated });
  };

  // Add Custom Sin
  const handleAddCustomSin = () => {
    const trimmed = customSinInput.trim();
    if (!trimmed) return;
    if (!values.customSins.includes(trimmed)) {
      onChange({
        ...values,
        customSins: [...values.customSins, trimmed],
      });
    }
    setCustomSinInput('');
  };

  // Remove Custom Sin
  const handleRemoveCustomSin = (index: number) => {
    const updated = values.customSins.filter((_, i) => i !== index);
    onChange({ ...values, customSins: updated });
  };

  // Toggle Pledge
  const handleTogglePledge = (pledge: string) => {
    const isSelected = values.selectedPledges.includes(pledge);
    const updated = isSelected
      ? values.selectedPledges.filter((p) => p !== pledge)
      : [...values.selectedPledges, pledge];
    onChange({ ...values, selectedPledges: updated });
  };

  // Add Custom Pledge
  const handleAddCustomPledge = () => {
    const trimmed = customPledgeInput.trim();
    if (!trimmed) return;
    if (!values.customPledges.includes(trimmed)) {
      onChange({
        ...values,
        customPledges: [...values.customPledges, trimmed],
      });
    }
    setCustomPledgeInput('');
  };

  // Remove Custom Pledge
  const handleRemoveCustomPledge = (index: number) => {
    const updated = values.customPledges.filter((_, i) => i !== index);
    onChange({ ...values, customPledges: updated });
  };

  // Reset form cleanly
  const handleReset = () => {
    setNameError(false);
    onChange({
      fullName: '',
      nickname: '',
      selectedSins: [],
      customSins: [],
      selectedPledges: [],
      customPledges: [],
      penaltyFeast: PENALTY_FEASTS[0],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.fullName.trim()) {
      setNameError(true);
      const nameInput = document.getElementById('name-input-field');
      nameInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nameInput?.focus();
      return;
    }
    setNameError(false);
    onSubmit();
  };

  const initialSinsList = DEFAULT_SINS.slice(0, 5);
  const extraSinsList = DEFAULT_SINS.slice(5);

  const initialPledgesList = DEFAULT_PLEDGES.slice(0, 4);
  const extraPledgesList = DEFAULT_PLEDGES.slice(4);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top Controls: Clean Reset */}
      <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-stone-200 shadow-xs">
        <div className="text-xs text-stone-600 font-medium">
          আপনার সত্য তথ্য দিয়ে নিচের ফরমটি পূরণ করুন:
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>মুছে ফেলুন</span>
        </button>
      </div>

      {/* Step 1: User Identity Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
            ১
          </div>
          <h2 className="text-base font-bold text-stone-800">
            আপনার পরিচয় (হলফকারী)
          </h2>
        </div>

        {/* Full Name Input */}
        <div>
          <label htmlFor="name-input-field" className="block text-sm font-medium text-stone-700 mb-1.5">
            আপনার নাম লিখুন <span className="text-red-500">*</span>
          </label>
          <input
            id="name-input-field"
            type="text"
            value={values.fullName}
            onChange={(e) => {
              onChange({ ...values, fullName: e.target.value });
              if (nameError && e.target.value.trim()) setNameError(false);
            }}
            placeholder="যেমন: জাইদুল ইসলাম"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm sm:text-base transition-all outline-none ${
              nameError
                ? 'border-red-400 bg-red-50/50 ring-2 ring-red-200'
                : 'border-stone-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100'
            }`}
          />
          {nameError && (
            <p className="flex items-center gap-1.5 text-xs text-red-600 font-medium mt-1.5 animate-fadeIn">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>অনুগ্রহ করে আপনার নামটি লিখুন! এটি স্ট্যাম্পে মুদ্রিত হবে।</span>
            </p>
          )}
        </div>

        {/* Nickname / Funny Title */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            ডাকনাম বা মজার উপাধি <span className="text-stone-400 font-normal">(ঐচ্ছিক)</span>
          </label>
          <input
            type="text"
            value={values.nickname}
            onChange={(e) => onChange({ ...values, nickname: e.target.value })}
            placeholder="যেমন: বিরিয়ানি বিশেষজ্ঞ, আলসে সম্রাট..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm sm:text-base focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
          />

          {/* Quick Title Badges */}
          <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-stone-400">মজার আইডিয়া:</span>
            {FUNNY_TITLES.slice(0, 6).map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => onChange({ ...values, nickname: title })}
                className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  values.nickname === title
                    ? 'bg-emerald-800 text-white border-emerald-800 font-medium'
                    : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step 2: 2026 Sins Selection */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">
              ২
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-800">
                ২০২৬ সালে কী কী 'পাপ' (মজার ভুল) করেছেন?
              </h2>
              <p className="text-xs text-stone-500">
                যেগুলো করেছেন সেগুলোতে টিক দিন
              </p>
            </div>
          </div>
          <Flame className="w-5 h-5 text-amber-500" />
        </div>

        {/* Core Sins Checkbox List */}
        <div className="space-y-2.5">
          {initialSinsList.map((sin) => {
            const isChecked = values.selectedSins.includes(sin);
            return (
              <label
                key={sin}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  isChecked
                    ? 'bg-amber-50/80 border-amber-300 shadow-xs ring-1 ring-amber-200'
                    : 'bg-white border-stone-200 hover:bg-stone-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleToggleSin(sin)}
                  className="mt-1 w-4 h-4 text-amber-600 rounded border-stone-300 focus:ring-amber-500"
                />
                <span className={`text-sm ${isChecked ? 'text-stone-900 font-semibold' : 'text-stone-700'}`}>
                  {sin}
                </span>
              </label>
            );
          })}

          {/* Show More Sins Accordion */}
          {showMoreSins &&
            extraSinsList.map((sin) => {
              const isChecked = values.selectedSins.includes(sin);
              return (
                <label
                  key={sin}
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all animate-fadeIn ${
                    isChecked
                      ? 'bg-amber-50/80 border-amber-300 shadow-xs ring-1 ring-amber-200'
                      : 'bg-white border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleSin(sin)}
                    className="mt-1 w-4 h-4 text-amber-600 rounded border-stone-300 focus:ring-amber-500"
                  />
                  <span className={`text-sm ${isChecked ? 'text-stone-900 font-semibold' : 'text-stone-700'}`}>
                    {sin}
                  </span>
                </label>
              );
            })}
        </div>

        {/* Toggle More Sins Button */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => setShowMoreSins(!showMoreSins)}
            className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-2 cursor-pointer"
          >
            {showMoreSins ? '— কম অপশন দেখুন' : `+ আরও ${extraSinsList.length}টি পাপের অপশন দেখুন`}
          </button>
        </div>

        {/* Custom Added Sins List */}
        {values.customSins.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <span className="text-xs font-semibold text-amber-900">আপনার যুক্ত করা বিশেষ ভুল:</span>
            {values.customSins.map((customSin, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-sm text-stone-800"
              >
                <span>{customSin}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCustomSin(idx)}
                  className="text-stone-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Custom Sin Input Field */}
        <div className="pt-2">
          <label className="block text-xs font-medium text-stone-600 mb-1">
            নিজের কোনো স্পেশাল ভুল থাকলে লিখুন:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customSinInput}
              onChange={(e) => setCustomSinInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomSin();
                }
              }}
              placeholder="যেমন: মাঝরাতে উঠে নুডুলস বানিয়ে খেয়েছি..."
              className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm focus:border-amber-600 focus:ring-2 focus:ring-amber-100 outline-none"
            />
            <button
              type="button"
              onClick={handleAddCustomSin}
              disabled={!customSinInput.trim()}
              className="px-3 py-2 bg-amber-800 hover:bg-amber-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>যোগ করুন</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 3: 2027 Pledges Selection */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
              ৩
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-800">
                ২০২৭ সালের জন্য কী শপথ নিচ্ছেন?
              </h2>
              <p className="text-xs text-stone-500">
                আপনার সংকল্পগুলো নির্বাচন করুন
              </p>
            </div>
          </div>
          <CheckSquare className="w-5 h-5 text-emerald-600" />
        </div>

        {/* Core Pledges Checkbox List */}
        <div className="space-y-2.5">
          {initialPledgesList.map((pledge) => {
            const isChecked = values.selectedPledges.includes(pledge);
            return (
              <label
                key={pledge}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  isChecked
                    ? 'bg-emerald-50/80 border-emerald-300 shadow-xs ring-1 ring-emerald-200'
                    : 'bg-white border-stone-200 hover:bg-stone-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleTogglePledge(pledge)}
                  className="mt-1 w-4 h-4 text-emerald-600 rounded border-stone-300 focus:ring-emerald-500"
                />
                <span className={`text-sm ${isChecked ? 'text-stone-900 font-semibold' : 'text-stone-700'}`}>
                  {pledge}
                </span>
              </label>
            );
          })}

          {/* Show More Pledges Accordion */}
          {showMorePledges &&
            extraPledgesList.map((pledge) => {
              const isChecked = values.selectedPledges.includes(pledge);
              return (
                <label
                  key={pledge}
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all animate-fadeIn ${
                    isChecked
                      ? 'bg-emerald-50/80 border-emerald-300 shadow-xs ring-1 ring-emerald-200'
                      : 'bg-white border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleTogglePledge(pledge)}
                    className="mt-1 w-4 h-4 text-emerald-600 rounded border-stone-300 focus:ring-emerald-500"
                  />
                  <span className={`text-sm ${isChecked ? 'text-stone-900 font-semibold' : 'text-stone-700'}`}>
                    {pledge}
                  </span>
                </label>
              );
            })}
        </div>

        {/* Toggle More Pledges Button */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => setShowMorePledges(!showMorePledges)}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer"
          >
            {showMorePledges ? '— কম অপশন দেখুন' : `+ আরও ${extraPledgesList.length}টি শপথের অপশন দেখুন`}
          </button>
        </div>

        {/* Custom Added Pledges List */}
        {values.customPledges.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <span className="text-xs font-semibold text-emerald-900">আপনার যুক্ত করা বিশেষ সংকল্প:</span>
            {values.customPledges.map((customPledge, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-stone-800"
              >
                <span>{customPledge}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCustomPledge(idx)}
                  className="text-stone-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Custom Pledge Input Field */}
        <div className="pt-2">
          <label className="block text-xs font-medium text-stone-600 mb-1">
            নিজের কোনো স্পেশাল শপথ থাকলে লিখুন:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customPledgeInput}
              onChange={(e) => setCustomPledgeInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomPledge();
                }
              }}
              placeholder="যেমন: নতুন কোনো স্কিল শিখবো..."
              className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none"
            />
            <button
              type="button"
              onClick={handleAddCustomPledge}
              disabled={!customPledgeInput.trim()}
              className="px-3 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>যোগ করুন</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 4: Penalty Feast Clause */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
          <div className="w-7 h-7 rounded-lg bg-red-100 text-red-800 flex items-center justify-center font-bold text-sm">
            ৪
          </div>
          <div>
            <h2 className="text-base font-bold text-stone-800">
              শপথ ভঙ্গের জরিমানা বা দণ্ডবিধি
            </h2>
            <p className="text-xs text-stone-500">
              ২০২৭ সালে শপথ ভঙ্গ করলে কী খেসারত দিতে হবে?
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {PENALTY_FEASTS.map((penalty) => (
            <label
              key={penalty}
              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                values.penaltyFeast === penalty
                  ? 'bg-red-50/80 border-red-300 ring-1 ring-red-200 shadow-xs'
                  : 'bg-white border-stone-200 hover:bg-stone-50'
              }`}
            >
              <input
                type="radio"
                name="penaltyFeast"
                checked={values.penaltyFeast === penalty}
                onChange={() => onChange({ ...values, penaltyFeast: penalty })}
                className="mt-1 text-red-600 focus:ring-red-500"
              />
              <span className="text-xs sm:text-sm text-stone-800 font-medium leading-tight">
                {penalty}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Main Submit Button */}
      <div className="sticky bottom-3 z-30 pt-2 pb-1">
        <button
          type="submit"
          className="w-full py-3.5 sm:py-4 px-6 bg-[#065f46] hover:bg-[#047857] active:scale-[0.99] text-[#fdf8e7] font-bold text-base sm:text-lg rounded-2xl shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2.5 transition-all border border-emerald-400/30 cursor-pointer"
        >
          <FileText className="w-5 h-5 text-amber-300" />
          <span>১০০ টাকার স্ট্যাম্প তৈরি করুন ও প্রিভিউ দেখুন</span>
        </button>
      </div>
    </form>
  );
}
