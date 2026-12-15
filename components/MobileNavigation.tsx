'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Menu, X, ArrowRight, ChevronRight } from 'lucide-react';

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const html = document.documentElement;

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverscroll = body.style.overscrollBehavior;

    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';

    return () => {
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
      body.style.overscrollBehavior = previousBodyOverscroll;
    };
  }, [open]);

  const navLink =
    'flex min-h-[58px] items-center justify-between border-b border-[#edf1ed] text-[17px] font-semibold text-[#19372b] transition hover:text-[#258568]';

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e1e9e4] bg-white text-slate-700 transition hover:bg-[#f5f9f6] lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex min-h-[100dvh] flex-col bg-white px-6 pt-[calc(env(safe-area-inset-top)+20px)] pb-[calc(env(safe-area-inset-bottom)+22px)] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-[#edf1ed] pb-5">
            <Link
              href="/"
              onClick={close}
              className="group flex items-center gap-2.5"
              aria-label="ComplianceTracker home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#123c32] text-white shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-[18px] font-bold tracking-tight text-[#123c32]">
                Compliance<span className="text-[#258568]">Tracker</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={close}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-[#f2f7f3]"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <Link href="/features" onClick={close} className={navLink}>
              Features
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </Link>

            <Link href="/how-it-works" onClick={close} className={navLink}>
              How it works
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </Link>

            <div className="border-b border-[#edf1ed] py-4">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#258568]">
                Solutions
              </p>
              <div className="flex flex-col">
                <Link href="/compliance-tracker-software" onClick={close} className="py-2.5 text-sm font-medium text-slate-700">
                  Compliance tracker software
                </Link>
                <Link href="/track-compliance-requirements" onClick={close} className="py-2.5 text-sm font-medium text-slate-700">
                  Track compliance requirements
                </Link>
                <Link href="/compliance-renewal-tracker" onClick={close} className="py-2.5 text-sm font-medium text-slate-700">
                  Licences &amp; renewals
                </Link>
                <Link href="/corrective-action-tracker" onClick={close} className="py-2.5 text-sm font-medium text-slate-700">
                  Corrective action tracker
                </Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" onClick={close} className="py-2.5 text-sm font-medium text-slate-700">
                  Spreadsheet alternative
                </Link>
              </div>
            </div>

            <a href="#faqs" onClick={close} className={navLink}>
              FAQs
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </a>

            <Link href="/about" onClick={close} className={navLink}>
              About
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </Link>
          </nav>

          <div className="flex shrink-0 flex-col gap-3 border-t border-[#edf1ed] bg-white pt-5">
            <Link
              href="/signin"
              onClick={close}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#19372b] bg-white px-6 text-base font-semibold text-[#19372b] transition hover:bg-[#f5f9f6]"
            >
              Sign in
            </Link>

            <Link
              href="/signup"
              onClick={close}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#123c32] px-6 text-base font-semibold text-white shadow-md shadow-[#123c32]/15 transition hover:bg-[#0d2d25]"
            >
              Get started for free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
