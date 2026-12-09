'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FileText,
  ListTodo,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const steps = [
  {
    label: 'Welcome',
    eyebrow: 'YOUR COMPLIANCE WORKSPACE',
    title: 'Let’s get your compliance organised.',
    description:
      'ComplianceTracker helps you keep obligations, supporting documents, renewals and follow-up work together in one workspace.',
    icon: Sparkles,
    points: [
      'Build a clear register of what your organisation must meet.',
      'Keep supporting documents linked to the right requirements.',
      'Stay ahead of deadlines, renewals and outstanding actions.',
    ],
    tip: 'You do not need to set everything up today. Start with one real requirement and build from there.',
  },
  {
    label: 'Requirements',
    eyebrow: 'STEP 1 · BUILD YOUR REGISTER',
    title: 'Start with what your organisation must do.',
    description:
      'A requirement is an obligation, rule or standard your organisation needs to meet. Your Compliance Register is where you keep track of them.',
    icon: ClipboardList,
    points: [
      'Open Compliance Register.',
      'Select Create Requirement.',
      'Enter a clear title, description, source, priority, owner and deadline.',
    ],
    tip: 'Start with an important real obligation, such as a legal requirement, internal policy or industry standard. You can add more later.',
  },
  {
    label: 'Evidence',
    eyebrow: 'STEP 2 · KEEP YOUR PROOF',
    title: 'Connect documents to your requirements.',
    description:
      'Evidence is the proof that helps show a requirement is being met. Keep it organised and link it to the relevant item in your register.',
    icon: FileCheck2,
    points: [
      'Select Upload at the top of your workspace.',
      'Choose Upload Compliance Evidence.',
      'Upload a supporting document and link it to an existing requirement.',
    ],
    tip: 'Examples include audit reports, policies, inspection records, certificates and other documents that demonstrate compliance.',
  },
  {
    label: 'Renewals',
    eyebrow: 'STEP 3 · WATCH EXPIRY DATES',
    title: 'Keep licences and renewals from expiring unnoticed.',
    description:
      'Some important documents have validity periods. Track these separately so you can see what is active, expiring soon or already expired.',
    icon: CalendarDays,
    points: [
      'Open Licences & Renewals to manage your records.',
      'Add a record manually, or select Upload and choose Upload Licence / Renewal Document.',
      'Check the document category, expiry date and responsible person before saving.',
    ],
    tip: 'Use this for business licences, insurance certificates, operating permits and professional certifications. These are renewal records, not ordinary evidence uploads.',
  },
  {
    label: 'Your team',
    eyebrow: 'STEP 4 · BRING YOUR TEAM',
    title: 'Invite colleagues to share the work.',
    description:
      'Compliance is easier when responsibilities are shared. Invite colleagues so they can access the workspace and help manage requirements, evidence and follow-up actions.',
    icon: Users,
    points: [
      'Open Account Settings in your workspace.',
      'Find Invite a team member and enter your colleague’s email address.',
      'Choose a workspace role (Member or Admin), then select Send invitation.',
    ],
    tip: 'Owners and Admins can send invitations. Only workspace Owners can change member roles. Start by inviting the people responsible for your compliance work.',
  },
  {
    label: 'Actions & review',
    eyebrow: 'STEP 5 · TURN GAPS INTO WORK',
    title: 'Assign the work and keep an eye on progress.',
    description:
      'When something needs attention, create an action so someone is responsible for following it up.',
    icon: ListTodo,
    points: [
      'Open Actions and select New Action.',
      'Describe what needs to be done, link a requirement if relevant, and assign an owner and due date.',
      'Return to Dashboard to monitor your compliance position and outstanding work.',
    ],
    tip: 'Use Reports to review your overall position and Activity History to see recorded changes. You can revisit this introduction from Account Settings.',
  },
];

const setupChecklist = [
  'Create your first requirement in Compliance Register.',
  'Upload supporting evidence and link it to that requirement.',
  'Record any relevant licence, insurance or permit expiry dates.',
  'Invite a colleague to your workspace.',
  'Create an action for something that needs follow-up.',
  'Check your Dashboard for deadlines and outstanding work.',
];

type WelcomeOnboardingProps = {
  onComplete: () => void;
};

export function WelcomeOnboarding({
  onComplete,
}: WelcomeOnboardingProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const current = steps[activeStep];
  const StepIcon = current.icon;
  const isLastStep = activeStep === steps.length - 1;

  const toggleChecklistItem = (index: number) => {
    setCheckedItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl sm:flex-row"
      >
        <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#123c32] p-7 text-white sm:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold tracking-tight">ComplianceTracker</p>
                <p className="text-xs text-emerald-100/70">Getting started</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100/60">
                Your setup guide
              </p>
              <div className="mt-5 space-y-2">
                {steps.map((step, index) => {
                  const StepNavIcon = step.icon;
                  const isActive = activeStep === index;
                  const isComplete = activeStep > index;

                  return (
                    <div
                      key={step.label}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                        isActive
                          ? 'bg-white text-[#123c32] shadow-sm'
                          : 'text-emerald-50/70'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-emerald-100'
                            : 'bg-white/10'
                        }`}
                      >
                        {isComplete ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <StepNavIcon className="h-4 w-4" />
                        )}
                      </span>
                      <span className="text-sm font-medium">{step.label}</span>
                      {isActive && (
                        <span className="ml-auto h-2 w-2 rounded-full bg-emerald-600" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              Built around your workflow
            </div>
            <p className="mt-2 text-xs leading-5 text-emerald-50/70">
              Set up the essentials first. You can add more requirements,
              documents and team members whenever you need.
            </p>
          </div>
        </aside>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
          <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-9 sm:py-5">
            <div className="flex items-center gap-2 sm:hidden">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f2ed] text-[#174b3b]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-slate-900">
                ComplianceTracker
              </span>
            </div>

            <div className="hidden text-sm font-medium text-slate-500 sm:block">
              A quick introduction to your workspace
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tabular-nums text-slate-500">
                Step {activeStep + 1} of {steps.length}
              </span>
              <button
                type="button"
                onClick={onComplete}
                aria-label="Close introduction"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div className="h-1.5 w-full bg-slate-100">
            <div
              className="h-full rounded-r-full bg-[#398263] transition-all duration-300"
              style={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>

          <div className="flex-1 px-5 py-7 sm:px-10 sm:py-9">
            <div className="mx-auto max-w-2xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f2ed] text-[#174b3b] shadow-sm">
                <StepIcon className="h-7 w-7" />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#398263]">
                {current.eyebrow}
              </p>

              <h2
                id="onboarding-title"
                className="mt-3 max-w-xl text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl"
              >
                {current.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                {current.description}
              </p>

              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
                <p className="text-sm font-bold text-slate-900">
                  {isLastStep ? 'Your first setup checklist' : 'What to do'}
                </p>

                {isLastStep ? (
                  <div className="mt-4 space-y-3">
                    {setupChecklist.map((item, index) => {
                      const isChecked = checkedItems.includes(index);

                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleChecklistItem(index)}
                          className="flex w-full items-start gap-3 text-left"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                              isChecked
                                ? 'border-[#398263] bg-[#398263] text-white'
                                : 'border-slate-300 bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span
                            className={`text-sm leading-6 ${
                              isChecked
                                ? 'text-slate-400 line-through'
                                : 'text-slate-700'
                            }`}
                          >
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <ol className="mt-4 space-y-3">
                    {current.points.map((point, index) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e4efe9] text-xs font-bold text-[#174b3b]">
                          {index + 1}
                        </span>
                        <span className="text-sm leading-6 text-slate-700">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#dcebe2] bg-[#f2f8f4] p-4">
                <Bell className="mt-0.5 h-5 w-5 shrink-0 text-[#398263]" />
                <div>
                  <p className="text-sm font-semibold text-[#174b3b]">
                    {isLastStep ? 'A helpful reminder' : 'Good to know'}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {current.tip}
                  </p>
                </div>
              </div>

              {isLastStep && (
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <FileText className="h-3.5 w-3.5" />
                    Evidence
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Renewals
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <Users className="h-3.5 w-3.5" />
                    Team
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <ListTodo className="h-3.5 w-3.5" />
                    Actions
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <FileCheck2 className="h-3.5 w-3.5" />
                    Reports
                  </span>
                </div>
              )}
            </div>
          </div>

          <footer className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-4 sm:px-9 sm:py-5">
            <button
              type="button"
              onClick={() =>
                setActiveStep((previous) => Math.max(0, previous - 1))
              }
              disabled={activeStep === 0}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:invisible"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            <div className="flex items-center gap-1.5 sm:hidden">
              {steps.map((step, index) => (
                <span
                  key={step.label}
                  className={`h-1.5 rounded-full transition-all ${
                    index === activeStep
                      ? 'w-5 bg-[#398263]'
                      : 'w-1.5 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {!isLastStep && (
                <button
                  type="button"
                  onClick={onComplete}
                  className="hidden rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 sm:inline-flex"
                >
                  Skip introduction
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (isLastStep) {
                    onComplete();
                  } else {
                    setActiveStep((previous) =>
                      Math.min(steps.length - 1, previous + 1)
                    );
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174b3b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#123c32] focus:outline-none focus:ring-2 focus:ring-[#398263] focus:ring-offset-2"
              >
                {isLastStep ? 'Get started' : 'Continue'}
                {isLastStep ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
