'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';

type WelcomeOnboardingProps = {
  onComplete: () => void;
};

const slides = [
  {
    label: 'WELCOME TO COMPLIANCETRACKER',
    title: 'Your compliance work, all in one place.',
    description:
      'Stay on top of requirements, documents, renewals and follow-up actions from one organised workspace.',
    icon: ShieldCheck,
    points: [
      'See what needs attention.',
      'Keep important records organised.',
      'Know who is responsible for each task.',
    ],
  },
  {
    label: '01 · COMPLIANCE REGISTER',
    title: 'Start with your requirements.',
    description:
      'Build a register of the obligations your organisation needs to meet, then assign responsibility and review dates.',
    icon: ClipboardList,
    points: [
      'Add your compliance requirements.',
      'Set priorities, owners and deadlines.',
      'Monitor each requirement’s status.',
    ],
  },
  {
    label: '02 · DOCUMENTS & RENEWALS',
    title: 'Keep evidence and expiry dates organised.',
    description:
      'Store supporting evidence separately from licences, insurance policies, permits and other documents that need renewal.',
    icon: FileCheck2,
    points: [
      'Upload and link evidence to requirements.',
      'Record licence and permit expiry dates.',
      'Get reminders before renewals are due.',
    ],
  },
  {
    label: '03 · ACTIONS & REPORTS',
    title: 'Turn compliance gaps into progress.',
    description:
      'Create follow-up actions, assign owners and due dates, then use reports to understand your compliance position.',
    icon: FileText,
    points: [
      'Assign corrective actions and track progress.',
      'Review overdue and outstanding work.',
      'Use reports and activity history to follow changes.',
    ],
  },
];

export function WelcomeOnboarding({ onComplete }: WelcomeOnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slides[currentSlide];
  const SlideIcon = slide.icon;
  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-onboarding-title"
    >
      <div className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onComplete}
          aria-label="Skip introduction"
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={20} />
        </button>

        <div className="h-1.5 w-full bg-slate-100">
          <div
            className="h-full rounded-r-full bg-[#398263] transition-all duration-500"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        <div className="px-6 pb-7 pt-10 sm:px-10 sm:pb-10 sm:pt-12">
          <div
            key={currentSlide}
            className="animate-[welcomeFadeIn_350ms_ease-out]"
          >
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf3ee] text-[#174b3b]">
              <SlideIcon size={32} strokeWidth={1.8} />
            </div>

            <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#398263]">
              {slide.label}
            </p>

            <h2
              id="welcome-onboarding-title"
              className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
            >
              {slide.title}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              {slide.description}
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
              {slide.points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#398263]"
                  />
                  <p className="text-sm leading-6 text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((previous) => Math.max(0, previous - 1))
              }
              disabled={currentSlide === 0}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:invisible"
            >
              <ArrowLeft size={17} />
              Back
            </button>

            <div className="flex items-center gap-2">
              {slides.map((item, index) => (
                <span
                  key={item.label}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-6 bg-[#398263]'
                      : 'w-1.5 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            {isLastSlide ? (
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174b3b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#123c32]"
              >
                Get started
                <CheckCircle2 size={17} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide((previous) =>
                    Math.min(slides.length - 1, previous + 1),
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#174b3b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#123c32]"
              >
                Next
                <ArrowRight size={17} />
              </button>
            )}
          </div>

          {!isLastSlide && (
            <button
              type="button"
              onClick={onComplete}
              className="mx-auto mt-5 block text-xs font-medium text-slate-400 transition hover:text-slate-600"
            >
              Skip introduction
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes welcomeFadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
