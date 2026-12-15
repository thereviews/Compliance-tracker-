import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Menu,
  ClipboardList,
  FileCheck2,
  ListChecks,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock3,
  ChartNoAxesCombined,
  Users,
  LockKeyhole,
  FileText,
  ChevronRight,
  Check,
  X,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compliance Tracker | Manage Requirements & Evidence',
  description:
    'Track business compliance requirements, assign actions, organise evidence and monitor review dates in one workspace. Keep your compliance work clear and up to date.',
  alternates: { canonical: '/' },
  keywords: [
    'compliance tracker',
    'compliance tracker software',
    'compliance tracking software for businesses',
    'business compliance tracker',
    'track compliance requirements',
  ],
  openGraph: {
    title: 'Compliance Tracker',
    description:
      'Organise business requirements, evidence, corrective actions and review dates in one compliance tracking workspace.',
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Compliance Tracker',
    description:
      'Track requirements, organise evidence, assign actions and keep business compliance work visible.',
  },
};

const faqs = [
  {
    question: 'What is a compliance tracker?',
    answer:
      'A compliance tracker is a tool for recording the requirements an organisation needs to follow and monitoring the work associated with them. It can help a team keep requirements, responsible people, current statuses, supporting evidence, actions and review dates organised.',
  },
  {
    question: 'What can I track with ComplianceTracker?',
    answer:
      'You can record business compliance requirements, add descriptions and relevant details, assign responsibility, monitor status and review dates, attach supporting evidence, and create corrective actions for work that needs follow-up.',
  },
  {
    question: 'Can I upload documents and link them to requirements?',
    answer:
      'Yes. You can upload supporting documents and associate evidence with relevant compliance records. This helps keep the documents connected to the requirements they support instead of leaving them scattered across unrelated folders.',
  },
  {
    question: 'Can more than one person work in a workspace?',
    answer:
      'ComplianceTracker includes team workspace functionality. You can invite colleagues and use workspace roles to support collaboration and control access.',
  },
  {
    question: 'Is a compliance tracker a replacement for legal advice?',
    answer:
      'No. ComplianceTracker helps organise and monitor compliance work, but it does not determine which laws apply to your organisation or guarantee that your business meets its legal obligations. Your organisation remains responsible for identifying applicable requirements and obtaining professional advice when needed.',
  },
  {
    question: 'When should a business move beyond spreadsheets?',
    answer:
      'A spreadsheet may be sufficient for a small number of straightforward requirements. A dedicated tracker can become useful when several people share responsibility, evidence needs to be connected to individual requirements, actions need follow-up, or review dates are becoming difficult to coordinate.',
  },
];

const features = [
  {
    icon: ClipboardList,
    number: '01',
    title: 'Compliance register',
    text: 'Create a record for each requirement, including its status, owner and next review date.',
  },
  {
    icon: FileCheck2,
    number: '02',
    title: 'Documents and evidence',
    text: 'Store policies and records alongside the requirements they help support.',
  },
  {
    icon: ListChecks,
    number: '03',
    title: 'Corrective actions',
    text: 'Assign follow-up tasks to an owner and track each action until it is completed.',
  },
  {
    icon: CalendarDays,
    number: '04',
    title: 'Deadlines and reviews',
    text: 'Keep important dates in view and make upcoming reviews easier to identify and follow up.',
  },
  {
    icon: ChartNoAxesCombined,
    number: '05',
    title: 'Compliance reports',
    text: 'Review summaries of compliance status and outstanding work to understand where attention is needed.',
  },
  {
    icon: Users,
    number: '06',
    title: 'Team workspace',
    text: 'Bring colleagues into a shared workspace with roles and permissions for team collaboration.',
  },
  {
    icon: CalendarDays,
    number: '07',
    title: 'Licences and renewals',
    text: 'Record licences, permits, insurance and certifications, then monitor expiry dates and upcoming renewals.',
  },
  {
    icon: Clock3,
    number: '08',
    title: 'Audit logs',
    text: 'Keep a chronological record of workspace activity, including who performed an action and when it happened.',
  },
];

function Brand() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="ComplianceTracker home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#123c32] text-white shadow-sm transition-transform group-hover:scale-105">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <span className="text-[18px] font-bold tracking-tight text-[#123c32]">
        Compliance<span className="text-[#258568]">Tracker</span>
      </span>
    </Link>
  );
}

function DashboardPreview() {
  const metrics = [
    { label: 'Total obligations', value: '30', note: 'Tracked in register', icon: ClipboardList, tone: 'slate' },
    { label: 'Compliance rate', value: '92%', note: '28 of 30 compliant', icon: ShieldCheck, tone: 'green' },
    { label: 'Open actions', value: '2', note: '0 overdue · on track', icon: ListChecks, tone: 'blue' },
    { label: 'Evidence coverage', value: '96%', note: '29 with linked files', icon: FileCheck2, tone: 'emerald' },
  ];

  const statuses = [
    { label: 'Compliant', value: 28, color: '#15966b' },
    { label: 'In progress', value: 1, color: '#3478e5' },
    { label: 'Under review', value: 1, color: '#d97706' },
  ];

  const attention = [
    { label: 'Upcoming review', detail: 'Information security policy · Due in 12 days', value: '1', tone: 'amber', icon: CalendarDays },
    { label: 'Evidence requested', detail: 'Annual supplier check · Assigned to Sarah M.', value: '1', tone: 'blue', icon: FileText },
    { label: 'Renewals due soon', detail: 'Public liability insurance · Next month', value: '1', tone: 'amber', icon: Clock3 },
  ];

  const navigation = [
    { label: 'Dashboard', icon: ChartNoAxesCombined, active: true },
    { label: 'Compliance Register', icon: ClipboardList },
    { label: 'Documents & Evidence', icon: FileCheck2 },
    { label: 'Licences & Renewals', icon: CalendarDays },
    { label: 'Actions', icon: ListChecks },
    { label: 'Reports', icon: FileText },
    { label: 'Activity History', icon: Clock3 },
    { label: 'Team', icon: Users },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[740px]">
      {/* Ambient glow behind dashboard */}
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-tr from-[#d7ece0]/80 via-[#e8f4ee]/60 to-transparent blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-[#d5e3da] bg-white shadow-[0_24px_70px_-20px_rgba(18,60,50,0.18)]">
        {/* Top bar */}
        <div className="flex h-12 items-center justify-between border-b border-[#ebf0ed] bg-white px-4 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="ml-2 hidden rounded-md bg-[#f4f8f5] px-2.5 py-1 text-[10px] font-medium text-slate-500 sm:inline-block">
              app.compliancetracker-app.com
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6eadf] bg-[#f0f9f4] px-2.5 py-0.5 text-[10px] font-semibold text-[#1c6b4d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1c6b4d]" />
              Audit ready
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[164px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="hidden border-r border-[#ebf0ed] bg-[#fafcfb] p-3.5 sm:block">
            <div className="mb-4 rounded-xl border border-[#e5ede8] bg-white p-2.5 shadow-2xs">
              <p className="text-[10px] font-bold text-[#19372b]">Acme Operations Ltd</p>
              <p className="mt-0.5 text-[9px] text-slate-400">Workspace · 4 members</p>
            </div>
            <p className="mb-2 px-2 text-[8px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Menu
            </p>
            <nav aria-label="Illustrative dashboard navigation" className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-medium ${
                      item.active
                        ? 'bg-[#123c32] text-white shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </nav>
            <div className="mt-6 border-t border-[#e9efeb] pt-3">
              <p className="flex items-center gap-2 px-2 text-[9px] text-slate-400">
                <LockKeyhole className="h-3 w-3" /> Role-based access
              </p>
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="min-w-0 bg-[#f8faf9] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#258568]">
                  Workspace Overview
                </p>
                <h2 className="mt-0.5 text-base font-bold tracking-tight text-[#123c32] sm:text-lg">
                  Compliance dashboard
                </h2>
              </div>
              <span className="rounded-lg bg-[#123c32] px-3 py-1.5 text-[10px] font-semibold text-white shadow-xs">
                + Add requirement
              </span>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {metrics.map((item) => {
                const Icon = item.icon;
                const tone = {
                  slate: 'text-[#123c32] bg-[#edf2ef]',
                  green: 'text-[#15803d] bg-[#dcfce7]',
                  blue: 'text-[#1d4ed8] bg-[#dbeafe]',
                  emerald: 'text-[#0f766e] bg-[#ccfbf1]',
                }[item.tone];
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#e4ece7] bg-white p-3 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate text-[9px] font-medium text-slate-500">{item.label}</p>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${tone}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2 text-xl font-bold tracking-tight text-[#123c32] sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 truncate text-[8px] text-slate-400">{item.note}</p>
                  </div>
                );
              })}
            </div>

            {/* Middle Panels */}
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {/* Compliance Status Donut */}
              <section className="rounded-xl border border-[#e4ece7] bg-white p-3.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold text-[#19372b]">Compliance status</h3>
                  <span className="text-[9px] font-semibold text-[#258568]">30 total</span>
                </div>
                <div className="mt-3.5 flex items-center gap-4">
                  <div
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background:
                        'conic-gradient(#15966b 0% 92%, #3478e5 92% 96%, #d97706 96% 100%)',
                    }}
                    role="img"
                    aria-label="Compliance status: 92% compliant"
                  >
                    <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white">
                      <span className="text-sm font-bold text-[#123c32]">92%</span>
                      <span className="text-[7px] text-slate-400">Ready</span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    {statuses.map((status) => (
                      <div key={status.label}>
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="flex items-center gap-1.5 text-slate-600">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: status.color }}
                            />
                            {status.label}
                          </span>
                          <strong className="text-slate-800">{status.value}</strong>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(status.value / 30) * 100}%`,
                              backgroundColor: status.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Upcoming & Attention */}
              <section className="rounded-xl border border-[#e4ece7] bg-white p-3.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold text-[#19372b]">Upcoming items</h3>
                  <span className="rounded-md bg-[#f0f9f4] px-2 py-0.5 text-[8px] font-semibold text-[#1c6b4d]">
                    0 overdue
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {attention.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-lg border border-[#f0f4f1] bg-[#fbfdfb] p-2"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eef6f1] text-[#258568]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[9px] font-semibold text-[#19372b]">
                            {item.label}
                          </p>
                          <p className="truncate text-[8px] text-slate-400">{item.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop caption + Mobile post-preview CTA */}
      <div className="mt-2 flex flex-col items-center gap-3 sm:mt-2 sm:flex-row sm:justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dfe9e3] bg-white px-3 py-1 text-[11px] font-medium text-[#2c4a3e] shadow-2xs sm:ml-auto">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#258568]" />
          Illustrative workspace preview
        </span>
        <Link
          href="/signup"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123c32] px-6 text-xs font-semibold text-white shadow-md shadow-[#123c32]/15 transition hover:bg-[#0d2d25] sm:w-auto lg:hidden"
        >
          Try this workspace for free <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function RegisterPreview() {
  const rows = [
    ['Review access permissions', 'IT security', 'Alex Morgan', '15 Dec 2026', '2 files', 'In progress', 'bg-blue-50 text-blue-700'],
    ['Maintain staff records', 'HR', 'Jamie Lee', '18 Dec 2026', '1 file', 'Needs review', 'bg-amber-50 text-amber-700'],
    ['Review supplier agreements', 'Operations', 'Taylor Reed', '08 Jan 2027', '3 files', 'Compliant', 'bg-emerald-50 text-emerald-700'],
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce6df] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#edf1ed] px-4 py-3.5">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Compliance register</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Requirements and responsibilities</p>
        </div>
        <span className="rounded-lg bg-[#123c32] px-3 py-1.5 text-[10px] font-semibold text-white">+ Add</span>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-3 bg-[#f8faf8] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-wide text-slate-400">
        <span>Requirement details</span>
        <span>Status</span>
      </div>
      {rows.map(([name, area, owner, review, evidence, status, style]) => (
        <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-[#edf1ed] px-4 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-[#19372b]">{name}</p>
            <p className="mt-0.5 truncate text-[9px] text-slate-400">
              {area} · {owner} · Review {review} ({evidence})
            </p>
          </div>
          <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-semibold ${style}`}>
            {status}
          </span>
        </div>
      ))}
    </div>
  );
}

function EvidencePreview() {
  const files = [
    ['Information security policy.pdf', 'Linked to Information security policy', '12 Nov 2026'],
    ['Staff training record.pdf', 'Linked to Staff training requirements', '10 Nov 2026'],
    ['Supplier assessment.pdf', 'Linked to Supplier review', '06 Nov 2026'],
  ];

  return (
    <div className="rounded-2xl border border-[#dce6df] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Documents &amp; evidence</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Supporting files linked to requirements</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf6ef] text-[#258568]">
          <FileCheck2 className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {files.map(([name, requirement, date]) => (
          <div key={name} className="flex items-center gap-3 rounded-xl border border-[#edf1ed] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f1f7f2] text-[#258568]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-[#19372b]">{name}</p>
              <p className="mt-0.5 truncate text-[9px] text-slate-400">
                {requirement} · {date}
              </p>
            </div>
            <span className="rounded-full bg-[#edf7f1] px-2.5 py-1 text-[9px] font-semibold text-[#258568]">
              Linked
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionsPreview() {
  const tasks = [
    ['Update access review documentation', 'Alex Morgan', '28 Nov 2026', 'Assigned', 'bg-blue-50 text-blue-700'],
    ['Collect outstanding training records', 'Jamie Lee', '30 Nov 2026', 'In progress', 'bg-amber-50 text-amber-700'],
    ['Review supplier evidence', 'Taylor Reed', '20 Nov 2026', 'Completed', 'bg-emerald-50 text-emerald-700'],
  ];

  return (
    <div className="rounded-2xl border border-[#dce6df] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Corrective actions</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Follow-up tasks and ownership</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf6ef] text-[#258568]">
          <ListChecks className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {tasks.map(([task, owner, due, status, style], index) => (
          <div key={task} className="flex items-center justify-between gap-3 rounded-xl border border-[#edf1ed] p-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f1f7f2] text-[10px] font-bold text-[#258568]">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[#19372b]">{task}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">
                  {owner} · Due {due}
                </p>
              </div>
            </div>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${style}`}>
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RenewalsPreview() {
  const renewals = [
    ['Business operating licence', 'City Council', '18 Dec 2026', 'Upcoming', 'bg-amber-50 text-amber-700'],
    ['Public liability insurance', 'ABC Insurance', '05 Jan 2027', 'Active', 'bg-emerald-50 text-emerald-700'],
    ['Professional certification', 'Industry Board', '22 Jan 2027', 'Active', 'bg-emerald-50 text-emerald-700'],
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce6df] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#edf1ed] px-4 py-3.5">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Licences &amp; renewals</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Expiry dates and renewal records</p>
        </div>
        <span className="rounded-lg bg-[#123c32] px-3 py-1.5 text-[10px] font-semibold text-white">
          + Add renewal
        </span>
      </div>
      {renewals.map(([name, authority, expiry, status, style]) => (
        <div key={name} className="flex items-center justify-between gap-3 border-t border-[#edf1ed] px-4 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-[#19372b]">{name}</p>
            <p className="mt-0.5 text-[9px] text-slate-400">
              {authority} · Expires {expiry}
            </p>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${style}`}>
            {status}
          </span>
        </div>
      ))}
    </div>
  );
}

function AuditLogPreview() {
  const events = [
    ['Alex Morgan', 'Updated requirement status · Review access permissions', 'Today · 10:42 AM'],
    ['Jamie Lee', 'Uploaded evidence · Staff training record.pdf', 'Today · 09:18 AM'],
    ['Taylor Reed', 'Created corrective action · Review supplier evidence', 'Yesterday · 03:26 PM'],
  ];

  return (
    <div className="rounded-2xl border border-[#dce6df] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Audit logs</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Workspace activity and change history</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf6ef] text-[#258568]">
          <Clock3 className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {events.map(([user, action, date]) => (
          <div key={`${user}-${action}`} className="flex items-start gap-3 border-b border-[#f2f5f3] pb-3 last:border-none last:pb-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf6ef] text-[9px] font-bold text-[#258568]">
              {user.split(' ').map((part) => part[0]).join('')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#19372b]">{user}</p>
              <p className="truncate text-[10px] text-slate-600">{action}</p>
              <p className="mt-0.5 text-[9px] text-slate-400">{date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsPreview() {
  return (
    <div className="rounded-2xl border border-[#dce6df] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#19372b]">Compliance reports</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Clear summary of status and work</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf6ef] text-[#258568]">
          <ChartNoAxesCombined className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#f5f9f6] p-3">
          <p className="text-[9px] font-medium text-slate-500">Requirements tracked</p>
          <p className="mt-1 text-2xl font-bold text-[#123c32]">24</p>
        </div>
        <div className="rounded-xl bg-[#f5f9f6] p-3">
          <p className="text-[9px] font-medium text-slate-500">Open actions</p>
          <p className="mt-1 text-2xl font-bold text-[#258568]">2</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-[#edf1ed] p-3">
        <div className="flex h-2.5 overflow-hidden rounded-full bg-[#edf1ed]">
          <span className="w-[75%] bg-[#258568]" />
          <span className="w-[15%] bg-[#8ec4a8]" />
          <span className="w-[10%] bg-amber-400" />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-3 text-[9px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#258568]" />
            Compliant <strong>18</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8ec4a8]" />
            In progress <strong>4</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Review <strong>2</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

function ProductShowcase({
  eyebrow,
  title,
  description,
  points,
  children,
  reverse = false,
  defaultOpen = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  children: React.ReactNode;
  reverse?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group overflow-hidden rounded-2xl border border-[#dfe8e2] bg-white shadow-2xs transition-all duration-200 open:border-[#bfd3c6] open:shadow-md"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 marker:hidden sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-[#eef6f1] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#258568]">
              {eyebrow}
            </span>
            <h3 className="text-base font-bold tracking-tight text-[#123c32] sm:text-lg">
              {title}
            </h3>
          </div>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-500 line-clamp-2 group-open:line-clamp-none">
            {description}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce8df] bg-[#f6faf7] text-lg font-medium text-[#123c32] transition group-open:rotate-45 group-open:bg-[#123c32] group-open:text-white">
          +
        </span>
      </summary>

      <div
        className={`grid items-center gap-8 border-t border-[#edf2ee] bg-[#fafcfb] p-5 sm:p-7 lg:grid-cols-2 lg:gap-10 ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div className="min-w-0">{children}</div>
        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#258568]">
            Key Capabilities
          </p>
          <ul className="mt-4 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#258568]" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  );
}

export default function HomePage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ComplianceTracker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://compliancetracker-app.com',
    description:
      'A business compliance tracking workspace for recording requirements, organising supporting evidence, assigning corrective actions and monitoring review dates.',
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ComplianceTracker',
    alternateName: 'Compliance Tracker',
    url: 'https://compliancetracker-app.com/',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#19372b] selection:bg-[#123c32] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#ebf0ed] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <Brand />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <Link href="/features" className="text-sm font-medium text-slate-600 transition hover:text-[#123c32]">
              Features
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-[#123c32]">
              How it works
            </Link>
            <details className="group relative">
              <summary className="cursor-pointer list-none text-sm font-medium text-slate-600 transition hover:text-[#123c32]">
                Solutions
              </summary>
              <div className="absolute left-0 top-full z-50 mt-3 hidden w-64 flex-col rounded-2xl border border-[#e2ebe5] bg-white p-2 shadow-xl shadow-[#123c32]/10 group-open:flex">
                <Link href="/compliance-tracker-software" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#123c32]">
                  Compliance tracker software
                </Link>
                <Link href="/track-compliance-requirements" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#123c32]">
                  Track compliance requirements
                </Link>
                <Link href="/compliance-renewal-tracker" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#123c32]">
                  Licences &amp; renewals
                </Link>
                <Link href="/corrective-action-tracker" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#123c32]">
                  Corrective action tracker
                </Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#123c32]">
                  Spreadsheet alternative
                </Link>
              </div>
            </details>
            <a href="#why-use-a-tracker" className="text-sm font-medium text-slate-600 transition hover:text-[#123c32]">
              Why use a tracker?
            </a>
            <a href="#faqs" className="text-sm font-medium text-slate-600 transition hover:text-[#123c32]">
              FAQs
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/signin"
              className="hidden rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-[#f3f8f4] hover:text-[#123c32] sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#123c32] px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0d2d25] sm:px-5 sm:text-sm"
            >
              <span>Get started</span>
              <span className="hidden sm:inline">for free</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            <details className="relative lg:hidden">
              <summary
                aria-label="Open navigation menu"
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-[#e1e9e4] bg-white text-slate-700 transition hover:bg-[#f5f9f6]"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </summary>
              <div className="absolute right-0 top-full z-50 mt-3 flex w-60 flex-col rounded-2xl border border-[#e2ebe5] bg-white p-2 shadow-xl shadow-[#123c32]/10">
                <Link href="/features" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Features
                </Link>
                <Link href="/how-it-works" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  How it works
                </Link>
                <div className="my-1 border-t border-[#edf1ed]" />
                <p className="px-3.5 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#258568]">
                  Solutions
                </p>
                <Link href="/compliance-tracker-software" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Compliance tracker software
                </Link>
                <Link href="/track-compliance-requirements" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Track compliance requirements
                </Link>
                <Link href="/compliance-renewal-tracker" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Licences &amp; renewals
                </Link>
                <Link href="/corrective-action-tracker" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Corrective action tracker
                </Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Spreadsheet alternative
                </Link>
                <div className="my-1 border-t border-[#edf1ed]" />
                <a href="#why-use-a-tracker" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  Why use a tracker?
                </a>
                <a href="#faqs" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  FAQs
                </a>
                <Link href="/about" className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#f2f7f3]">
                  About
                </Link>
                <Link href="/signin" className="mt-1 rounded-xl bg-[#f2f7f3] px-3.5 py-2.5 text-sm font-semibold text-[#123c32] sm:hidden">
                  Sign in
                </Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative isolate px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(215,236,224,0.6),transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7e8de] bg-[#f2f8f4] px-3.5 py-1.5 text-xs font-semibold text-[#1e6046]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#258568]" />
              Business compliance, made clearer
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-[#123c32] sm:text-5xl lg:text-[3.75rem]">
              A practical <span className="text-[#258568]">compliance tracker</span> for your business.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              ComplianceTracker helps you organise requirements, assign responsibility, keep supporting evidence together and follow important actions and review dates — all in one workspace.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#123c32] px-7 text-sm font-semibold text-white shadow-lg shadow-[#123c32]/20 transition hover:-translate-y-0.5 hover:bg-[#0d2d25]"
              >
                Get started for free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#d5e2da] bg-white px-7 text-sm font-semibold text-[#19372b] transition hover:border-[#9ec2ad] hover:bg-[#f7fbf8]"
              >
                Explore features <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Micro-Copy */}
            <p className="mt-3 text-xs font-medium text-slate-400">
              Free plan available · Set up in 2 minutes · No credit card required
            </p>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#ebf0ed] pt-6 text-xs font-semibold text-[#2a4a3d]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#258568]" /> Clear ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#258568]" /> Organised evidence
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#258568]" /> Visible deadlines
              </span>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      {/* Before vs After Comparison Strip */}
      <section className="border-y border-[#e6eee9] bg-[#f7faf8] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e3ebe6] bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Before · Scattered Tools
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2.5">
                  <X className="h-4 w-4 shrink-0 text-rose-500" />
                  Spreadsheets with outdated status columns and broken links
                </li>
                <li className="flex items-center gap-2.5">
                  <X className="h-4 w-4 shrink-0 text-rose-500" />
                  Audit evidence buried across emails and shared folders
                </li>
                <li className="flex items-center gap-2.5">
                  <X className="h-4 w-4 shrink-0 text-rose-500" />
                  Missed licence renewals and forgotten corrective actions
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#c6ded0] bg-[#f1f8f4] p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#258568]">
                After · ComplianceTracker Workspace
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#19372b]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#258568]" />
                  Single register with clear status, owner and next review date
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#258568]" />
                  Policies and certificates attached directly to requirements
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#258568]" />
                  Automated visibility over upcoming deadlines and follow-ups
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Capabilities Grid */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#258568]">
              ONE CONNECTED WORKSPACE
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c32] sm:text-4xl">
              The tools to organise your compliance work.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              A compliance tracker should do more than list obligations. It should help your team see what needs to be done, who is responsible and where the supporting information belongs.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group rounded-2xl border border-[#e3ece7] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#b7d3c2] hover:shadow-lg hover:shadow-[#123c32]/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf6ef] text-[#258568] transition group-hover:bg-[#123c32] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#b8ccc0]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#123c32]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-[#d5e2da] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c32] transition hover:border-[#123c32] hover:bg-[#f7faf8]"
            >
              Explore all features <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Product Showcases (Compact Accordion Drawers) */}
      <section className="border-y border-[#e6eee9] bg-[#f7faf8] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#258568]">
              SEE HOW IT FITS TOGETHER
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c32] sm:text-4xl">
              From requirements to evidence and follow-up.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Keep the different parts of business compliance connected, instead of managing every task in a separate place.
            </p>
          </div>

          <div className="space-y-4">
            <ProductShowcase
              defaultOpen
              eyebrow="01 / REGISTER"
              title="Keep every requirement in a structured register."
              description="Build a record for each requirement, with its category, current status, accountable owner and next review date."
              points={[
                'Record requirements and supporting descriptions.',
                'Assign responsibility so ownership is clear.',
                'Review statuses and important dates in one list.',
              ]}
            >
              <RegisterPreview />
            </ProductShowcase>

            <ProductShowcase
              eyebrow="02 / EVIDENCE"
              title="Keep supporting evidence connected to the work."
              description="See which requirement each file supports and when it was added, so policies, records and other evidence are easier to locate during a review."
              points={[
                'Upload supporting documents to your workspace.',
                'Associate evidence with relevant compliance records.',
                'Keep related information easier to locate and review.',
              ]}
              reverse
            >
              <EvidencePreview />
            </ProductShowcase>

            <ProductShowcase
              eyebrow="03 / ACTIONS"
              title="Give follow-up work a clear owner."
              description="Turn identified gaps into trackable tasks. Give each action an owner and due date, then monitor its status through to completion."
              points={[
                'Record actions that need to be completed.',
                'Assign responsibility for follow-up.',
                'Monitor action status as work progresses.',
              ]}
            >
              <ActionsPreview />
            </ProductShowcase>

            <ProductShowcase
              eyebrow="04 / REPORTS"
              title="Understand what is complete and what needs attention."
              description="Review how requirements are distributed across compliance statuses, then identify open actions and records that need attention."
              points={[
                'Review compliance status across recorded requirements.',
                'Identify outstanding work and open actions.',
                'Use a clearer overview to guide your next review.',
              ]}
              reverse
            >
              <ReportsPreview />
            </ProductShowcase>

            <ProductShowcase
              eyebrow="05 / RENEWALS"
              title="Keep licences and renewal dates from slipping through the cracks."
              description="Maintain a dedicated record of business licences, permits, insurance and certifications. Keep expiry dates, issuing authorities and supporting evidence organised in one place."
              points={[
                'Record licence and certification details.',
                'Monitor expiry dates and upcoming renewals.',
                'Receive reminders when renewal deadlines approach.',
              ]}
            >
              <RenewalsPreview />
            </ProductShowcase>

            <ProductShowcase
              eyebrow="06 / AUDIT LOGS"
              title="See the history of activity across your workspace."
              description="Maintain a chronological activity record that helps teams understand who performed an action and when changes were made."
              points={[
                'Review recorded workspace activity.',
                'See who performed an action and when.',
                'Support accountability with an accessible change history.',
              ]}
              reverse
            >
              <AuditLogPreview />
            </ProductShowcase>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#258568]">
              HOW IT WORKS
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c32] sm:text-4xl">
              A simple process for keeping compliance on track.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Move from recording requirements to reviewing progress in one connected workspace.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: '01',
                icon: ClipboardList,
                title: 'Record requirements',
                text: 'Create records for the obligations and internal requirements you monitor.',
              },
              {
                number: '02',
                icon: Users,
                title: 'Assign ownership',
                text: 'Make responsibility for each requirement clear.',
              },
              {
                number: '03',
                icon: FileCheck2,
                title: 'Attach evidence',
                text: 'Keep supporting documents connected to relevant records.',
              },
              {
                number: '04',
                icon: CalendarDays,
                title: 'Review progress',
                text: 'Check statuses, dates and follow-up actions.',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#e3ece7] bg-[#fafcfb] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#258568] shadow-2xs border border-[#e3ece7]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#9cb5a7]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#123c32]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#258568] transition hover:text-[#123c32]"
            >
              See how ComplianceTracker works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Understanding Compliance Tracking */}
      <section id="why-use-a-tracker" className="border-y border-[#e6eee9] bg-[#f7faf8] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#258568]">
              UNDERSTANDING COMPLIANCE TRACKING
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c32] sm:text-4xl">
              What is a compliance tracker?
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              A compliance tracker is a tool businesses use to record requirements and monitor the work involved in meeting them. It helps organise responsibilities, progress, supporting evidence, review dates and outstanding tasks.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Instead of keeping this information across separate spreadsheets, folders and email conversations, a dedicated workspace brings related compliance activities together so they are easier to manage and review.
            </p>
          </div>

          <div className="rounded-2xl border border-[#dce6df] bg-white p-6 shadow-xs sm:p-8">
            <h3 className="text-lg font-bold text-[#123c32]">
              Who can use a compliance tracker?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Useful for teams responsible for keeping business requirements organised, including:
            </p>
            <ul className="mt-5 space-y-3.5">
              {[
                'Small and growing businesses',
                'Operations and administration teams',
                'People responsible for internal policies and reviews',
                'Teams coordinating evidence and corrective actions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#19372b]">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#258568]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#258568]">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c32] sm:text-4xl">
              Compliance tracker FAQs.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Learn more about compliance tracking, organising evidence and using ComplianceTracker to keep business requirements in view.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#258568] transition hover:text-[#123c32]"
            >
              Visit the FAQ page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#e3ece7] bg-white p-5 transition open:border-[#bfd3c6] open:bg-[#fafcfb] sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold leading-6 text-[#123c32] sm:text-base">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf6ef] text-[#258568] transition group-open:rotate-45 group-open:bg-[#123c32] group-open:text-white">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* High-Contrast Closing CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#123c32] px-6 py-14 shadow-xl shadow-[#123c32]/15 sm:px-12 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8fd4b2]">
                A MORE ORGANISED APPROACH
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Bring your compliance work into one clear workspace.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#cde3d7] sm:text-base">
                Keep requirements, supporting evidence, responsibilities and follow-up activities organised with ComplianceTracker.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              <Link
                href="/signup"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-bold text-[#123c32] shadow-md transition hover:-translate-y-0.5 hover:bg-[#edf6ef]"
              >
                Get started for free <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-[#9ec4b1]">No credit card required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e5ece7] bg-[#f7faf8] px-5 pb-8 pt-14 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-[#e5ece7] pb-11 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
            <div className="max-w-sm">
              <Brand />
              <p className="mt-5 text-sm leading-7 text-slate-500">
                A clearer way to organise business compliance requirements, supporting documents, responsibilities and follow-up.
              </p>
              <Link
                href="/signup"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#258568] transition hover:text-[#123c32]"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#123c32]">Product</h2>
              <nav aria-label="Product links" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-500">
                <Link href="/features" className="transition hover:text-[#258568]">Features</Link>
                <Link href="/compliance-tracker-software" className="transition hover:text-[#258568]">Compliance tracker software</Link>
                <Link href="/compliance-renewal-tracker" className="transition hover:text-[#258568]">Compliance renewal tracker</Link>
                <Link href="/corrective-action-tracker" className="transition hover:text-[#258568]">Corrective action tracker</Link>
              </nav>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#123c32]">Explore</h2>
              <nav aria-label="Explore links" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-500">
                <Link href="/how-it-works" className="transition hover:text-[#258568]">How it works</Link>
                <Link href="/track-compliance-requirements" className="transition hover:text-[#258568]">Track compliance requirements</Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="transition hover:text-[#258568]">Spreadsheet alternative</Link>
                <Link href="/about" className="transition hover:text-[#258568]">About</Link>
                <Link href="/faq" className="transition hover:text-[#258568]">FAQs</Link>
              </nav>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#123c32]">Your account</h2>
              <nav aria-label="Account links" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-500">
                <Link href="/signin" className="transition hover:text-[#258568]">Sign in</Link>
                <Link href="/signup" className="transition hover:text-[#258568]">Create an account</Link>
              </nav>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} ComplianceTracker. All rights reserved.</p>
            <p>Business compliance, made clearer.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
