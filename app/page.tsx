import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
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
    <Link href="/" className="flex items-center gap-2.5" aria-label="ComplianceTracker home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#123c32] text-white shadow-sm">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <span className="text-[18px] font-bold tracking-tight text-[#172b25]">
        Compliance<span className="text-[#258568]">Tracker</span>
      </span>
    </Link>
  );
}

function DashboardPreview() {
  const metrics = [
    { label: 'Total obligations', value: '30', note: 'Tracked in your register', icon: ClipboardList, tone: 'slate' },
    { label: 'Compliance rate', value: '23%', note: '7 of 30 obligations compliant', icon: ShieldCheck, tone: 'blue' },
    { label: 'Open actions', value: '10', note: '9 overdue', icon: ListChecks, tone: 'amber' },
    { label: 'Evidence coverage', value: '83%', note: '25 obligations with linked evidence', icon: FileCheck2, tone: 'green' },
  ];

  const statuses = [
    { label: 'Compliant', value: 7, color: '#15966b' },
    { label: 'In progress', value: 10, color: '#3478e5' },
    { label: 'Under review', value: 5, color: '#d97706' },
    { label: 'Non-compliant', value: 8, color: '#dc4545' },
  ];

  const attention = [
    { label: 'Overdue requirements', detail: 'Past deadline and not compliant', value: '20', tone: 'red', icon: CalendarDays },
    { label: 'Missing evidence', detail: 'Requirements without linked documents', value: '5', tone: 'amber', icon: FileText },
    { label: 'Overdue actions', detail: 'Open actions past their due date', value: '9', tone: 'red', icon: ListChecks },
    { label: 'Expiring licences & renewals', detail: 'Due within the next 30 days', value: '0', tone: 'amber', icon: Clock3 },
    { label: 'Expired licences & renewals', detail: 'Past their expiry date', value: '4', tone: 'red', icon: CircleAlert },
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
    <div className="home-dashboard-preview relative mx-auto w-full max-w-[760px]">
      <div className="home-dashboard-glow pointer-events-none absolute -inset-8 rounded-[36px]" />

      <div className="home-dashboard-shell relative overflow-hidden rounded-[22px] border border-[#dfe8e2] bg-white">
        <div className="flex h-12 items-center justify-between border-b border-[#edf1ee] bg-white px-3.5 sm:h-[54px] sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#123c32] text-white shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold tracking-tight text-[#20352d] sm:text-xs">ComplianceTracker</p>
              <p className="text-[8px] text-slate-400 sm:text-[9px]">Compliance workspace</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-[#e3eee6] bg-[#f3f8f4] px-2.5 py-1 text-[9px] font-semibold text-[#397653] sm:inline-flex">
              Workspace overview
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#edf2ee] text-[9px] font-bold text-[#456457]">GO</span>
          </div>
        </div>

        <div className="grid grid-cols-[92px_minmax(0,1fr)] sm:grid-cols-[154px_minmax(0,1fr)]">
          <aside className="home-dashboard-sidebar border-r border-[#edf1ee] bg-[#fafcfb] px-1 py-2 sm:px-3 sm:py-4">
            <p className="mb-2 px-2 text-[7px] font-bold uppercase tracking-[.14em] text-slate-400 sm:text-[8px]">Current workspace</p>
            <div className="mb-5 rounded-lg border border-[#e8eeea] bg-white px-2 py-2">
              <p className="text-[9px] font-semibold text-[#34483d] sm:text-[10px]">My Workspace</p>
              <p className="mt-1 text-[8px] text-slate-400">Workspace owner</p>
            </div>
            <p className="mb-2 px-2 text-[7px] font-bold uppercase tracking-[.14em] text-slate-400 sm:text-[8px]">Workspace</p>
            <nav aria-label="Illustrative dashboard navigation" className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex min-w-0 items-center gap-1 rounded-lg px-1.5 py-1.5 text-[7px] font-medium sm:gap-2 sm:px-2 sm:py-2.5 sm:text-[9px] ${
                      item.active
                        ? 'border border-[#e1ebf8] bg-[#edf4fc] text-[#285a9d]'
                        : 'text-slate-500'
                    }`}
                  >
                    <Icon className="h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </nav>
            <div className="mt-5 border-t border-[#e9efeb] pt-3">
              <p className="flex items-center gap-2 px-2 text-[8px] text-slate-400">
                <LockKeyhole className="h-3 w-3" /> Account settings
              </p>
            </div>
          </aside>

          <div className="home-dashboard-content min-w-0 bg-[#f8fafc] p-1.5 sm:p-4">
            <div className="mb-3 flex items-end justify-between gap-2 sm:mb-4">
              <div className="min-w-0">
                <p className="text-[8px] font-semibold text-[#397653] sm:text-[9px]">WORKSPACE OVERVIEW</p>
                <h2 className="mt-1 text-[14px] font-bold tracking-tight text-[#172b25] sm:text-lg">Compliance dashboard</h2>
                <p className="mt-0.5 text-[8px] text-slate-500 sm:text-[9px]">Monitor obligations, evidence and outstanding work.</p>
              </div>
              <span className="hidden shrink-0 rounded-lg bg-[#174b3b] px-2.5 py-2 text-[8px] font-semibold text-white sm:inline-flex sm:text-[9px]">
                + Upload
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {metrics.map((item) => {
                const Icon = item.icon;
                const tone = {
                  slate: 'text-[#253c32] bg-[#eff3f0]',
                  blue: 'text-[#2865c7] bg-[#edf3ff]',
                  amber: 'text-[#b7791f] bg-[#fff7e8]',
                  green: 'text-[#16815e] bg-[#eaf7f0]',
                }[item.tone];
                return (
                  <div key={item.label} className="home-dashboard-kpi min-w-0 rounded-lg border border-[#e7edf0] bg-white p-1.5 sm:rounded-xl sm:p-3">
                    <div className="flex items-center justify-between gap-1">
                      <p className="break-words text-[7px] font-medium leading-tight text-slate-500 sm:text-[9px]">{item.label}</p>
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md sm:h-6 sm:w-6 sm:rounded-lg ${tone}`}>
                        <Icon className="h-3 w-3" />
                      </span>
                    </div>
                    <p className="mt-1 text-[16px] font-bold leading-none tracking-tight text-[#172b25] sm:mt-2 sm:text-[23px]">{item.value}</p>
                    <p className="mt-1 break-words text-[6px] leading-tight text-slate-400 sm:mt-1.5 sm:text-[8px]">{item.note}</p>
                    {item.label === 'Compliance rate' && (
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-[23%] rounded-full bg-[#3478e5]" />
                      </div>
                    )}
                    {item.label === 'Evidence coverage' && (
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-[83%] rounded-full bg-[#15966b]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-2.5 grid gap-2.5 sm:mt-3 sm:grid-cols-2">
              <section className="home-dashboard-panel min-w-0 rounded-lg border border-[#e7edf0] bg-white p-1.5 sm:rounded-xl sm:p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[9px] font-bold text-[#263b30] sm:text-[10px]">Compliance status</h3>
                    <p className="mt-0.5 text-[7px] text-slate-400 sm:text-[8px]">Current distribution of obligations</p>
                  </div>
                  <span className="text-[8px] font-semibold text-[#3266ad]">Full register ↗</span>
                </div>
                <div className="mt-3 flex items-center gap-3 sm:mt-4 sm:gap-4">
                  <div
                    className="home-dashboard-donut flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full sm:h-[92px] sm:w-[92px]"
                    style={{ background: 'conic-gradient(#15966b 0% 23.33%, #3478e5 23.33% 56.66%, #d97706 56.66% 73.33%, #dc4545 73.33% 100%)' }}
                    role="img"
                    aria-label="Compliance status: 7 compliant, 10 in progress, 5 under review, 8 non-compliant"
                  >
                    <div className="flex h-[42px] w-[42px] flex-col items-center justify-center rounded-full bg-white sm:h-[70px] sm:w-[70px]">
                      <span className="text-[12px] font-bold leading-none text-[#172b25] sm:text-lg">23%</span>
                      <span className="mt-0.5 text-[6px] leading-tight text-slate-400 sm:mt-1 sm:text-[7px]">Compliant</span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
                    {statuses.map((status) => (
                      <div key={status.label} className="min-w-0">
                        <div className="flex items-center justify-between gap-1 text-[6px] leading-tight sm:text-[8px]">
                          <span className="flex min-w-0 items-center gap-1 text-slate-500 sm:gap-1.5">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: status.color }} />
                            <span className="truncate">{status.label}</span>
                          </span>
                          <strong className="text-slate-700">{status.value}</strong>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full" style={{ width: `${(status.value / 30) * 100}%`, backgroundColor: status.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#edf1f3] pt-2.5">
                  <div className="rounded-lg bg-[#f7f9fb] p-2">
                    <p className="text-[7px] text-slate-400">Requirements with evidence</p>
                    <p className="mt-0.5 text-[12px] font-bold text-[#263b30]">25</p>
                  </div>
                  <div className="rounded-lg bg-[#f7f9fb] p-2">
                    <p className="text-[7px] text-slate-400">Missing evidence</p>
                    <p className="mt-0.5 text-[12px] font-bold text-[#263b30]">5</p>
                  </div>
                </div>
              </section>

              <section className="home-dashboard-panel min-w-0 rounded-lg border border-[#e7edf0] bg-white p-1.5 sm:rounded-xl sm:p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[9px] font-bold text-[#263b30] sm:text-[10px]">Attention required</h3>
                    <p className="mt-0.5 text-[7px] text-slate-400 sm:text-[8px]">Items that may need your attention</p>
                  </div>
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#fff7e8] text-[#b7791f]">
                    <CircleAlert className="h-3 w-3" />
                  </span>
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {attention.map((item) => {
                    const Icon = item.icon;
                    const isRed = item.tone === 'red';
                    return (
                      <div key={item.label} className="flex min-w-0 items-center gap-1 rounded-md border border-[#f0f2f3] px-1 py-1 sm:gap-2 sm:rounded-lg sm:px-2 sm:py-1.5">
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md sm:h-6 sm:w-6 ${isRed ? 'bg-[#fff0f0] text-[#c34b4b]' : 'bg-[#fff7e8] text-[#b7791f]'}`}>
                          <Icon className="h-3 w-3" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="break-words text-[6px] font-semibold leading-tight text-[#34483d] sm:text-[8px]">{item.label}</p>
                          <p className="break-words text-[5px] leading-tight text-slate-400 sm:text-[7px]">{item.detail}</p>
                        </div>
                        <strong className={`shrink-0 text-[10px] ${isRed ? 'text-[#b83e45]' : 'text-[#a66b1d]'}`}>{item.value}</strong>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 rounded-lg bg-[#f6f8fa] p-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[7px] font-semibold text-slate-600">Open actions</span>
                    <strong className="text-[8px] text-[#263b30]">10</strong>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[91%] rounded-full bg-[#3478e5]" />
                  </div>
                  <p className="mt-1 text-[6px] text-slate-400">1 completed out of 11 total actions</p>
                </div>
              </section>
            </div>

            <section className="home-dashboard-panel mt-2.5 overflow-hidden rounded-xl border border-[#e7edf0] bg-white sm:mt-3">
              <div className="flex items-center justify-between gap-2 px-2.5 py-2.5 sm:px-3 sm:py-3">
                <div>
                  <h3 className="text-[9px] font-bold text-[#263b30] sm:text-[10px]">Deadline overview</h3>
                  <p className="mt-0.5 text-[7px] text-slate-400 sm:text-[8px]">Overdue and upcoming requirements and actions</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <span className="rounded-md bg-[#fff0f0] px-1.5 py-1 text-[7px] font-semibold text-[#b83e45]">29 overdue</span>
                  <span className="rounded-md bg-[#edf4ff] px-1.5 py-1 text-[7px] font-semibold text-[#3266ad]">0 upcoming</span>
                </div>
              </div>
              <div className="grid grid-cols-[minmax(0,1.3fr)_0.5fr_0.8fr] gap-2 border-y border-[#edf1f3] bg-[#f8fafb] px-2.5 py-1.5 text-[6px] font-bold uppercase tracking-wide text-slate-400 sm:px-3 sm:text-[7px]">
                <span>Item</span><span>Type</span><span>Due date</span>
              </div>
              {[
                ['Update compliance records', 'Action', 'Nov 9, 2026'],
                ['Obtain written pre-approval', 'Requirement', 'Nov 10, 2026'],
              ].map((row) => (
                <div key={row[0]} className="grid grid-cols-[minmax(0,1.3fr)_0.5fr_0.8fr] gap-2 border-b border-[#f0f2f3] px-2.5 py-2 text-[7px] sm:px-3 sm:text-[8px]">
                  <span className="truncate font-semibold text-[#34483d]">{row[0]}</span>
                  <span className="truncate text-slate-500">{row[1]}</span>
                  <span className="truncate font-semibold text-[#b34a4a]">{row[2]} · Overdue</span>
                </div>
              ))}
            </section>
            <p className="mt-2 text-center text-[7px] text-slate-400">Illustrative dashboard preview</p>
          </div>
        </div>
      </div>

      <div className="home-dashboard-float absolute -bottom-4 -left-3 hidden items-center gap-2.5 rounded-xl border border-[#e3ebe5] bg-white p-3 sm:flex lg:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf6ef] text-[#23845e]">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[10px] font-bold text-[#263b30]">Your compliance, in view</p>
          <p className="text-[8px] text-slate-500">One organised workspace</p>
        </div>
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
    <div className="overflow-hidden rounded-2xl border border-[#e3ebe4] bg-white shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)]">
      <div className="flex items-center justify-between border-b border-[#edf1ed] px-4 py-4">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Compliance register</p>
          <p className="mt-1 text-[10px] text-slate-400">Requirements and responsibilities</p>
        </div>
        <span className="rounded-lg bg-[#174b3b] px-3 py-2 text-[10px] font-semibold text-white">+ Add</span>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-3 bg-[#f8faf8] px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-slate-400">
        <span>Requirement details</span><span>Status</span>
      </div>
      {rows.map(([name, area, owner, review, evidence, status, style]) => (
        <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-[#edf1ed] px-4 py-4">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-[#34483d]">{name}</p>
            <p className="mt-1 truncate text-[9px] text-slate-400">{area} · {owner}</p>
            <p className="mt-1 text-[9px] text-slate-400">Review {review} · {evidence}</p>
          </div>
          <span className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[9px] font-semibold ${style}`}>{status}</span>
        </div>
      ))}
      <div className="border-t border-[#edf1ed] bg-[#fbfcfb] px-4 py-3 text-[9px] text-slate-400">
        Illustrative register entries
      </div>
    </div>
  );
}

function EvidencePreview() {
  const files = [
    ['Information security policy.pdf', 'PDF document', 'Information security policy', '12 Nov 2026'],
    ['Staff training record.pdf', 'PDF document', 'Staff training requirements', '10 Nov 2026'],
    ['Supplier assessment.pdf', 'PDF document', 'Supplier review', '06 Nov 2026'],
  ];

  return (
    <div className="rounded-2xl border border-[#e3ebe4] bg-white p-4 shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)] sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Documents &amp; evidence</p>
          <p className="mt-1 text-[10px] text-slate-400">Supporting files in one place</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263]">
          <FileCheck2 className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {files.map(([name, type, requirement, date]) => (
          <div key={name} className="flex items-center gap-3 rounded-xl border border-[#edf1ed] p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f1f7f2] text-[#398263]">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold text-[#34483d] sm:text-[11px]">{name}</p>
              <p className="mt-1 truncate text-[9px] text-slate-400">{type} · Linked to {requirement}</p>
              <p className="mt-1 text-[9px] text-slate-400">Uploaded {date}</p>
            </div>
            <span className="hidden rounded-full bg-[#edf7f1] px-2.5 py-1.5 text-[9px] font-semibold text-[#398263] sm:inline-flex">
              Linked
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-dashed border-[#bfd5c5] bg-[#f8fbf8] px-4 py-4 text-center">
        <FileCheck2 className="mx-auto h-5 w-5 text-[#6c9d80]" />
        <p className="mt-2 text-[10px] font-semibold text-[#34483d]">Upload supporting evidence</p>
        <p className="mt-1 text-[9px] text-slate-400">Connect documents to relevant records</p>
      </div>
      <p className="mt-3 text-center text-[9px] text-slate-400">Illustrative evidence list</p>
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
    <div className="rounded-2xl border border-[#e3ebe4] bg-white p-4 shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)] sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Corrective actions</p>
          <p className="mt-1 text-[10px] text-slate-400">Follow-up work and ownership</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263]">
          <ListChecks className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {tasks.map(([task, owner, due, status, style], index) => (
          <div key={task} className="flex items-start gap-3 rounded-xl border border-[#edf1ed] p-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f1f7f2] text-[10px] font-bold text-[#398263]">
              0{index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold leading-5 text-[#34483d] sm:text-[11px]">{task}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${style}`}>{status}</span>
                <span className="text-[9px] text-slate-500">{owner}</span>
                <span className="text-[9px] text-slate-400">Due {due}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[9px] text-slate-400">Illustrative action list</p>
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
    <div className="overflow-hidden rounded-2xl border border-[#e3ebe4] bg-white shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)]">
      <div className="flex items-center justify-between border-b border-[#edf1ed] px-4 py-4">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Licences &amp; renewals</p>
          <p className="mt-1 text-[10px] text-slate-400">Expiry dates and renewal records</p>
        </div>
        <span className="rounded-lg bg-[#174b3b] px-3 py-2 text-[10px] font-semibold text-white">+ Add renewal</span>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-3 bg-[#f8faf8] px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-slate-400">
        <span>Licence or certification</span><span>Expiry</span>
      </div>
      {renewals.map(([name, authority, expiry, status, style]) => (
        <div key={name} className="flex items-center justify-between gap-3 border-t border-[#edf1ed] px-4 py-4">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold text-[#34483d] sm:text-[11px]">{name}</p>
            <p className="mt-1 truncate text-[9px] text-slate-400">{authority}</p>
            <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[9px] font-semibold ${style}`}>{status}</span>
          </div>
          <span className="shrink-0 text-[9px] font-medium text-slate-600">{expiry}</span>
        </div>
      ))}
      <div className="border-t border-[#edf1ed] bg-[#fbfcfb] px-4 py-3 text-[9px] text-slate-400">
        Illustrative renewal records
      </div>
    </div>
  );
}

function AuditLogPreview() {
  const events = [
    ['Alex Morgan', 'Updated requirement status', 'Review access permissions', 'Today · 10:42 AM'],
    ['Jamie Lee', 'Uploaded evidence', 'Staff training record.pdf', 'Today · 09:18 AM'],
    ['Taylor Reed', 'Created corrective action', 'Review supplier evidence', 'Yesterday · 03:26 PM'],
  ];

  return (
    <div className="rounded-2xl border border-[#e3ebe4] bg-white p-4 shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)] sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Audit logs</p>
          <p className="mt-1 text-[10px] text-slate-400">Workspace activity and change history</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263]">
          <Clock3 className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-5 space-y-4">
        {events.map(([user, action, record, date]) => (
          <div key={`${user}-${action}`} className="flex gap-3">
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#edf6ef] text-[9px] font-bold text-[#398263]">
              {user.split(' ').map(part => part[0]).join('')}
            </span>
            <div className="min-w-0 flex-1 border-b border-[#edf1ed] pb-4">
              <p className="text-[10px] font-semibold text-[#34483d] sm:text-[11px]">{user}</p>
              <p className="mt-1 text-[10px] text-slate-600">{action}</p>
              <p className="mt-1 truncate text-[9px] text-slate-400">{record}</p>
              <p className="mt-2 text-[9px] text-slate-400">{date}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[9px] text-slate-400">Illustrative activity history</p>
    </div>
  );
}

function ReportsPreview() {
  return (
    <div className="rounded-2xl border border-[#e3ebe4] bg-white p-4 shadow-[0_20px_60px_-35px_rgba(23,59,45,0.3)] sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#263d30]">Compliance reports</p>
          <p className="mt-1 text-[10px] text-slate-400">A clearer view of outstanding work</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263]">
          <ChartNoAxesCombined className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#f5f9f5] p-3">
          <p className="text-[9px] font-medium text-slate-500">Requirements tracked</p>
          <p className="mt-2 text-2xl font-bold text-[#284b3b]">24</p>
        </div>
        <div className="rounded-xl bg-[#f5f9f5] p-3">
          <p className="text-[9px] font-medium text-slate-500">Open actions</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">5</p>
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-[#edf1ed] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-[#34483d]">Status overview</p>
          <span className="text-[9px] text-slate-400">Example data</span>
        </div>
        <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-[#edf1ed]">
          <span className="w-1/2 bg-[#398263]" />
          <span className="w-[29%] bg-[#9fc7aa]" />
          <span className="w-[13%] bg-amber-400" />
          <span className="w-[8%] bg-rose-400" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[9px] text-slate-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#398263]" />Compliant <strong className="text-slate-700">12</strong></span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#9fc7aa]" />In progress <strong className="text-slate-700">7</strong></span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" />Needs review <strong className="text-slate-700">3</strong></span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" />Non-compliant <strong className="text-slate-700">2</strong></span>
        </div>
      </div>
      <p className="mt-3 text-center text-[9px] text-slate-400">Illustrative report preview</p>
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
      className="group overflow-hidden rounded-3xl border border-[#e4ece6] bg-white shadow-[0_8px_30px_rgba(25,55,43,0.045)] transition-shadow duration-300 open:shadow-[0_16px_45px_rgba(25,55,43,0.075)]"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-6 marker:hidden sm:p-8 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">
            {eyebrow}
          </p>
          <h3 className="mt-3 text-xl font-bold tracking-tight text-[#19372b] sm:text-2xl">
            {title}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            {description}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dce8df] bg-[#f4f8f5] text-xl font-medium text-[#286b50] transition duration-300 group-open:rotate-180">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>

      <div className={`grid items-center gap-8 border-t border-[#edf1ed] bg-[#fbfdfb] p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="min-w-0">{children}</div>
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#398263]">
            What you can do
          </p>
          <ul className="mt-5 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398263]" />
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
    <main className="home-page min-h-screen overflow-hidden bg-white text-[#20352d]">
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

      <header className="sticky top-0 z-50 border-b border-[#edf1ed] bg-white/90 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <Link href="/features" className="text-sm font-semibold text-slate-600 transition hover:text-[#258568]">Features</Link>
            <Link href="/how-it-works" className="text-sm font-semibold text-slate-600 transition hover:text-[#258568]">How it works</Link>
            <details className="group relative">
              <summary className="cursor-pointer list-none text-sm font-semibold text-slate-600 transition hover:text-[#258568]">
                Solutions
              </summary>
              <div className="absolute left-0 top-full z-50 mt-3 hidden w-64 flex-col rounded-2xl border border-[#e2ebe5] bg-white p-2.5 shadow-xl shadow-[#183628]/10 group-open:flex">
                <Link href="/compliance-tracker-software" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Compliance tracker software</Link>
                <Link href="/track-compliance-requirements" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Track compliance requirements</Link>
                <Link href="/compliance-renewal-tracker" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Licences &amp; renewals</Link>
                <Link href="/corrective-action-tracker" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Corrective action tracker</Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Spreadsheet alternative</Link>
              </div>
            </details>
            <a href="#why-use-a-tracker" className="text-sm font-semibold text-slate-600 transition hover:text-[#258568]">Why use a tracker?</a>
            <a href="#faqs" className="text-sm font-semibold text-slate-600 transition hover:text-[#258568]">FAQs</a>
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link href="/signin" className="inline-flex shrink-0 whitespace-nowrap rounded-lg px-1.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-[#f3f8f4] hover:text-[#174b3b] sm:px-3 sm:text-sm">Sign in</Link>
            <Link href="/signup" className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#174b3b] px-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#103b2e] sm:gap-2 sm:px-4 sm:text-sm">
              <span>Get started</span><span className="hidden sm:inline"> for free</span> <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            <details className="relative lg:hidden">
              <summary aria-label="Open navigation menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-[#e1e9e4] bg-white text-slate-700 transition hover:border-[#b9d1c1] hover:bg-[#f5f9f6]">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </summary>
              <div className="absolute right-0 top-full z-50 mt-3 flex w-60 flex-col rounded-2xl border border-[#e2ebe5] bg-white p-2.5 shadow-xl shadow-[#183628]/10">
                <Link href="/features" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Features</Link>
                <Link href="/how-it-works" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">How it works</Link>
                <div className="my-1 border-t border-[#edf1ed]" />
                <p className="px-3.5 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#398263]">Solutions</p>
                <Link href="/compliance-tracker-software" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Compliance tracker software</Link>
                <Link href="/track-compliance-requirements" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Track compliance requirements</Link>
                <Link href="/compliance-renewal-tracker" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Licences &amp; renewals</Link>
                <Link href="/corrective-action-tracker" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Corrective action tracker</Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Spreadsheet alternative</Link>
                <a href="#why-use-a-tracker" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">Why use a tracker?</a>
                <a href="#faqs" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">FAQs</a>
                <Link href="/about" className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#f2f7f3] hover:text-[#174b3b]">About</Link>
                <div className="my-1 border-t border-[#edf1ed]" />
                <Link href="/signin" className="rounded-xl px-3.5 py-3 text-sm font-semibold text-[#174b3b] transition hover:bg-[#f2f7f3] sm:hidden">Sign in</Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(205,232,215,0.72),transparent_48%)]" />
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-[#f1f7f2] blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dcebe0] bg-[#f1f8f3] px-3.5 py-2 text-xs font-semibold text-[#286b4e]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Business compliance, made clearer
            </div>
            <h1 className="text-[2.65rem] font-bold leading-[1.08] tracking-[-0.055em] text-[#19372b] sm:text-6xl lg:text-[4.1rem]">
              A practical <span className="text-[#398263]">compliance tracker</span> for your business.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              ComplianceTracker helps you organise requirements, assign responsibility, keep supporting evidence together and follow important actions and review dates — all in one workspace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#174b3b] px-7 text-sm font-semibold text-white shadow-lg shadow-[#174b3b]/15 transition hover:-translate-y-0.5 hover:bg-[#103b2e]">
                Get started for free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/features" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#dce6de] bg-white px-7 text-sm font-semibold text-[#304b3d] transition hover:border-[#a9c9b3] hover:bg-[#f8fbf8]">
                Explore features <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#398263]" /> Clear ownership</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#398263]" /> Organised evidence</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#398263]" /> Visible deadlines</span>
            </div>
            <p className="mt-7 text-xs leading-6 text-slate-400">
              A practical workspace for keeping track of the compliance work your business needs to manage.
            </p>
          </div>
          <DashboardPreview />
        </div>
      </section>

      {/* Benefit strip */}
      <section className="border-y border-[#e8eee9] bg-[#f8faf8] px-5 py-8 sm:px-8 sm:py-9">
        <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-3 sm:gap-8">
          {[
            { icon: ClipboardList, title: 'Know what needs attention', text: 'See current requirement status at a glance.' },
            { icon: FileCheck2, title: 'Keep evidence organised', text: 'Keep supporting files linked to relevant work.' },
            { icon: Clock3, title: 'Keep responsibilities clear', text: 'See who owns each action and review date.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e1ebe3] bg-white text-[#398263] shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#263d30]">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-6 text-slate-500">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">ONE CONNECTED WORKSPACE</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19372b] sm:text-4xl">
              The tools to organise your compliance work.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-500">
              A compliance tracker should do more than list obligations. It should help your team see what needs to be done, who is responsible and where the supporting information belongs.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="group rounded-2xl border border-[#e6ede7] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#c4d9c9] hover:shadow-xl hover:shadow-[#214c36]/5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263] transition group-hover:bg-[#174b3b] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-widest text-[#b0c5b5]">{item.number}</span>
                  </div>
                  <h3 className="mt-6 text-base font-bold text-[#263d30]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{item.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-[#287452] transition hover:text-[#174b3b]">
              Explore all features <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Product showcases */}
      <section className="border-y border-[#e8eee9] bg-[#f8faf8] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">SEE HOW IT FITS TOGETHER</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19372b] sm:text-4xl">
              From requirements to evidence and follow-up.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-500">
              Keep the different parts of business compliance connected, instead of managing every task in a separate place.
            </p>
          </div>

          <div className="space-y-20 lg:space-y-28">
            <ProductShowcase
              defaultOpen
              eyebrow="01 / COMPLIANCE REGISTER"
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
              eyebrow="02 / DOCUMENTS & EVIDENCE"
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
              eyebrow="03 / CORRECTIVE ACTIONS"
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
              eyebrow="04 / REPORTS & PROGRESS"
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
              eyebrow="05 / LICENCES & RENEWALS"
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

      {/* How it works */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">HOW IT WORKS</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19372b] sm:text-4xl">
              A simple process for keeping compliance on track.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Move from recording requirements to reviewing progress in one connected workspace.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: '01', icon: ClipboardList, title: 'Record requirements', text: 'Create records for the obligations and internal requirements you monitor.' },
              { number: '02', icon: Users, title: 'Assign ownership', text: 'Make responsibility for each requirement clear.' },
              { number: '03', icon: FileCheck2, title: 'Attach evidence', text: 'Keep supporting documents connected to relevant records.' },
              { number: '04', icon: CalendarDays, title: 'Review progress', text: 'Check statuses, dates and follow-up actions.' },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="rounded-2xl border border-[#e6ede7] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf6ef] text-[#398263]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-widest text-[#b0c5b5]">{step.number}</span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#263d30]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-7 text-center">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-[#287452] transition hover:text-[#174b3b]">
              See how ComplianceTracker works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What a compliance tracker is and who it serves */}
      <section id="why-use-a-tracker" className="bg-[#f8faf8] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">UNDERSTANDING COMPLIANCE TRACKING</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19372b] sm:text-4xl">
              What is a compliance tracker?
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              A compliance tracker is a tool businesses use to record requirements and monitor the work involved in meeting them. It helps organise responsibilities, progress, supporting evidence, review dates and outstanding tasks.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Instead of keeping this information across separate spreadsheets, folders and email conversations, a dedicated workspace brings related compliance activities together so they are easier to manage and review.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e4ece5] bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#263d30]">Who can use a compliance tracker?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Useful for teams responsible for keeping business requirements organised, including:
            </p>
            <ul className="mt-5 space-y-4">
              {[
                'Small and growing businesses',
                'Operations and administration teams',
                'People responsible for internal policies and reviews',
                'Teams coordinating evidence and corrective actions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#34483d]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398263]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#398263]">COMMON QUESTIONS</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19372b] sm:text-4xl">
              Compliance tracker FAQs.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Learn more about compliance tracking, organising evidence and using ComplianceTracker to keep business requirements in view.
            </p>
            <Link href="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#287452] transition hover:text-[#174b3b]">
              Visit the FAQ page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group rounded-xl border border-[#e6ede7] bg-white p-5 open:border-[#cfe1d3] open:bg-[#fbfdfb] sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold leading-6 text-[#263d30]">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf6ef] text-[#398263] transition group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-slate-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#173d31] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a6d3b6]">A MORE ORGANISED APPROACH</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Bring your compliance work into one clear workspace.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#d0e0d5] sm:text-base">
              Keep requirements, supporting evidence, responsibilities and follow-up activities organised with ComplianceTracker.
            </p>
          </div>
          <Link href="/signup" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-bold text-[#174b3b] transition hover:-translate-y-0.5 hover:bg-[#edf6ef]">
            Get started for free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e5ece7] bg-[#f7faf8] px-5 pb-7 pt-14 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-[#e5ece7] pb-11 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
            <div className="max-w-sm">
              <Brand />
              <p className="mt-5 text-sm leading-7 text-slate-500">
                A clearer way to organise business compliance requirements, supporting documents, responsibilities and follow-up.
              </p>
              <Link href="/signup" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#258568] transition hover:text-[#174b3b]">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#19372b]">Product</h2>
              <nav aria-label="Product links" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-500">
                <Link href="/features" className="transition hover:text-[#258568]">Features</Link>
                <Link href="/compliance-tracker-software" className="transition hover:text-[#258568]">Compliance tracker software</Link>
                <Link href="/compliance-renewal-tracker" className="transition hover:text-[#258568]">Compliance renewal tracker</Link>
                <Link href="/corrective-action-tracker" className="transition hover:text-[#258568]">Corrective action tracker</Link>
              </nav>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#19372b]">Explore</h2>
              <nav aria-label="Explore links" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-500">
                <Link href="/how-it-works" className="transition hover:text-[#258568]">How it works</Link>
                <Link href="/track-compliance-requirements" className="transition hover:text-[#258568]">Track compliance requirements</Link>
                <Link href="/compliance-tracker-spreadsheet-alternative" className="transition hover:text-[#258568]">Spreadsheet alternative</Link>
                <Link href="/about" className="transition hover:text-[#258568]">About</Link>
                <Link href="/faq" className="transition hover:text-[#258568]">FAQs</Link>
              </nav>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#19372b]">Your account</h2>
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
