import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle = 'Compliance Tracker Audit Trails | ComplianceTracker';

const pageDescription =
  'Review recorded compliance activity in one workspace. Track changes to requirements, corrective actions, evidence and renewals, with activity details and change history.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/compliance-tracker-audit-trails',
  },
  keywords: [
    'compliance tracker audit trails',
    'compliance activity history',
    'compliance audit log',
    'compliance change tracking',
    'compliance record history',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/compliance-tracker-audit-trails',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const eventTypes = [
  {
    title: 'Requirements',
    body: 'Review recorded creation, updates and deletion of compliance requirements, including changes to owners, deadlines, priorities and status.',
  },
  {
    title: 'Corrective actions',
    body: 'See recorded changes to action items, including titles, descriptions, assignees, due dates and status.',
  },
  {
    title: 'Documents and evidence',
    body: 'Keep a record of evidence uploads and deletions, with details such as file name, document type and linked requirement.',
  },
  {
    title: 'Licences and renewals',
    body: 'Review recorded changes to renewal records, including categories, expiry dates, issuing authorities and responsible people.',
  },
];

const reviewSteps = [
  {
    title: 'Find the activity',
    body: 'Open Activity History in your workspace and review the chronological list of recorded events.',
  },
  {
    title: 'Filter the records',
    body: 'Narrow the history by event type or record category to focus on the activity you need to review.',
  },
  {
    title: 'Understand the change',
    body: 'Review the recorded actor, affected record and available before-and-after details for an update.',
  },
];

const faqs = [
  {
    question: 'What is a compliance audit trail?',
    answer:
      'A compliance audit trail is a record of activity relating to compliance work. It helps a team review which changes were recorded, which records were affected and who performed the activity.',
  },
  {
    question: 'What activity does ComplianceTracker record?',
    answer:
      'Activity History records supported create, update and delete events for compliance requirements, corrective actions, evidence and licences or renewals. Workspace member activity may also appear where it is recorded by the application.',
  },
  {
    question: 'Can I see who made a change?',
    answer:
      'Recorded activity includes the authenticated user responsible for the event, together with the workspace and affected record. The Activity History view displays available actor and event information.',
  },
  {
    question: 'Can I see what changed?',
    answer:
      'For recorded updates, ComplianceTracker stores available before-and-after values for fields that changed. Creation and deletion events include relevant record details where available.',
  },
  {
    question: 'Can I filter Activity History?',
    answer:
      'Yes. You can filter recorded activity by event type and record category, including requirements, actions, evidence, licences and renewals, and team members.',
  },
  {
    question: 'Does the activity history cover every action in the workspace?',
    answer:
      'The history covers supported events recorded by the application. It should not be treated as a complete record of every possible system, database or external action.',
  },
  {
    question: 'Is the audit trail tamper-proof or immutable?',
    answer:
      'No. ComplianceTracker provides an activity history to help teams review recorded workspace changes. It is not represented as a tamper-proof or immutable audit archive.',
  },
  {
    question: 'Can I use Activity History alongside compliance reports?',
    answer:
      'Yes. Activity History complements the compliance register, evidence records, corrective actions, renewals and reports by providing additional context about recorded workspace changes.',
  },
];

export default function ComplianceTrackerAuditTrailsPage() {
  return (
    <PublicPageLayout
      eyebrow="Compliance activity history"
      title="See What Changes Across Your Compliance Workspace"
      description="Keep a clearer record of compliance work as it changes. Review recorded activity across requirements, corrective actions, evidence and licences or renewals, with details about who made a change and what was affected."
    >
      <section className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A clearer record of workspace activity
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Understand how compliance records change over time.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            Compliance work does not stand still. Requirements are updated, actions are reassigned, evidence is added and renewal details change. Without a useful activity history, it can be difficult to understand what happened or who made a particular change.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker records supported workspace events in Activity History, giving your team one place to review recorded changes across important compliance records.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Get started for free
            </Link>
            <Link
              href="/features"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-900"
            >
              Explore features
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-[0_12px_40px_rgba(15,75,45,0.07)]">
          <div className="border-b border-slate-100 bg-emerald-50/70 px-5 py-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-800">
              Activity History
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Illustrative recorded workspace events
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b border-slate-100 p-4 sm:gap-3 sm:p-5">
            {[
              ['Created', 'Record added'],
              ['Updated', 'Details changed'],
              ['Deleted', 'Record removed'],
            ].map(([label, detail]) => (
              <div key={label} className="rounded-xl border border-slate-100 p-3">
                <p className="text-sm font-semibold text-slate-900">{label}</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">{detail}</p>
              </div>
            ))}
          </div>
          <div className="divide-y divide-slate-100">
            {[
              {
                event: 'Requirement updated',
                record: 'Equipment inspection procedure',
                actor: 'Workspace member',
                detail: 'Status: In progress → Compliant',
                type: 'Updated',
              },
              {
                event: 'Evidence uploaded',
                record: 'Inspection report.pdf',
                actor: 'Workspace member',
                detail: 'Document added to workspace',
                type: 'Created',
              },
              {
                event: 'Renewal created',
                record: 'Operating licence',
                actor: 'Workspace owner',
                detail: 'New renewal record registered',
                type: 'Created',
              },
            ].map((item) => (
              <div key={item.event} className="px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">{item.event}</p>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800">
                    {item.type}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{item.record}</p>
                <p className="mt-2 text-xs text-slate-500">{item.detail}</p>
                <p className="mt-2 text-[11px] text-slate-400">By {item.actor} · Example activity</p>
              </div>
            ))}
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:px-6">
            Illustrative content — not live workspace data
          </p>
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="recorded-activity">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Recorded compliance activity
          </p>
          <h2 id="recorded-activity" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Follow changes across the records your team manages.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Activity History brings supported events from different parts of your compliance workspace into one view. Review the relevant record category and understand the context of recorded changes.
          </p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {eventTypes.map((item, index) => (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_5px_24px_rgba(15,45,32,0.035)] sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-emerald-800">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Reviewing activity
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Find the event and understand the change.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            When you need to review a change, Activity History gives you a practical starting point. Use the available filters to narrow the records, then review the event details that were captured.
          </p>
        </div>
        <div className="space-y-3">
          {reviewSteps.map((item, index) => (
            <div key={item.title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="change-details">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Change details
          </p>
          <h2 id="change-details" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            See available before-and-after values.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            For supported updates, the activity record can show which field changed and its previous and new values. This adds useful context beyond a simple notification that a record was edited.
          </p>
        </div>
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
            <p className="text-sm font-semibold text-slate-900">Example: requirement status changed</p>
            <p className="mt-1 text-xs text-slate-500">Illustrative before-and-after details</p>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Previous value</p>
              <p className="mt-2 text-base font-semibold text-slate-800">In progress</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">New value</p>
              <p className="mt-2 text-base font-semibold text-emerald-950">Compliant</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Connected compliance workspace
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Activity history alongside your everyday compliance work.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Reviewing activity is more useful when your underlying records are organised. ComplianceTracker brings the compliance register, evidence, corrective actions and renewal records together in one workspace.
          </p>
        </div>
        <div className="space-y-3">
          {[
            ['Compliance register', 'Maintain requirements, owners, deadlines and status.'],
            ['Documents and evidence', 'Keep supporting records organised and connected.'],
            ['Corrective actions', 'Assign follow-up work and monitor progress.'],
            ['Licences and renewals', 'Track expiry dates and renewal responsibilities.'],
          ].map(([title, body], index) => (
            <div key={title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="audit-trails-faqs">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2 id="audit-trails-faqs" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Compliance tracker audit trail FAQs
          </h2>
        </div>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <article key={faq.question} className="py-6">
              <h3 className="text-base font-semibold text-slate-950">{faq.question}</h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="mt-10 text-sm leading-7 text-slate-600">
        See how{' '}
        <Link href="/compliance-tracker-software" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">
          ComplianceTracker software
        </Link>{' '}
        brings compliance work together, explore the{' '}
        <Link href="/features" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">
          full set of features
        </Link>{' '}
        or review the{' '}
        <Link href="/how-it-works" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">
          way the workspace works
        </Link>.
      </p>
    </PublicPageLayout>
  );
}
