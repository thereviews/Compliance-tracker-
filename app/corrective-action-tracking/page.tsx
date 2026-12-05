import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle =
  'Corrective Action Tracking Software | ComplianceTracker';

const pageDescription =
  'Track corrective actions, assign owners, set due dates and monitor progress from open to completion. Keep follow-up work connected to your compliance requirements with ComplianceTracker.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/corrective-action-tracking',
  },
  keywords: [
    'corrective action tracking software',
    'corrective action tracking system',
    'corrective action tracking tool',
    'corrective action tracker',
    'compliance corrective action tracking',
    'corrective action management',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/corrective-action-tracking',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const workflow = [
  {
    number: '01',
    title: 'Record the corrective action',
    body:
      'Give each issue or outstanding item a clear title and description. Keep the work recorded in one place instead of relying on separate notes or informal follow-ups.',
  },
  {
    number: '02',
    title: 'Connect it to a requirement',
    body:
      'Link an action to the compliance requirement it relates to. This gives your team context about why the work is needed and keeps related compliance records connected.',
  },
  {
    number: '03',
    title: 'Assign responsibility and a due date',
    body:
      'Choose a team member to take responsibility and set a due date. Make ownership and expected completion dates visible alongside the action.',
  },
  {
    number: '04',
    title: 'Monitor progress through completion',
    body:
      'Update the action as work progresses. Use Open, In Progress and Completed statuses to see what is waiting, underway and finished.',
  },
];

const capabilities = [
  {
    number: '01',
    title: 'A central corrective action register',
    body:
      'Keep action titles, descriptions, linked requirements, assigned people, due dates and statuses together in a searchable register.',
  },
  {
    number: '02',
    title: 'Clear ownership',
    body:
      'Assign actions to members of your workspace so responsibility for follow-up work is visible. You can also identify actions that have not yet been assigned.',
  },
  {
    number: '03',
    title: 'Due dates and overdue visibility',
    body:
      'Set a required due date for each action. Outstanding actions past their due dates are identified as overdue so they are easier to prioritise.',
  },
  {
    number: '04',
    title: 'Progress status tracking',
    body:
      'Move actions between Open, In Progress and Completed. Update status directly from the action register as work moves forward.',
  },
  {
    number: '05',
    title: 'Search and filtering',
    body:
      'Find actions using search and narrow the register by status or assignment. This makes it easier to review a particular group of outstanding items.',
  },
  {
    number: '06',
    title: 'Action summaries and reports',
    body:
      'Review total, open, in-progress and completed actions, along with overdue work. Use the reporting area to understand the status of corrective follow-up.',
  },
];

const examples = [
  {
    title: 'A requirement needs attention',
    body:
      'Record the work needed, link it to the relevant compliance requirement and give the follow-up a due date.',
  },
  {
    title: 'A policy or procedure needs updating',
    body:
      'Create an action describing the update, assign a responsible team member and monitor its progress.',
  },
  {
    title: 'A compliance deadline has been missed',
    body:
      'Record the outstanding follow-up, make its owner and due date visible, and monitor it until the work is completed.',
  },
  {
    title: 'A team needs to review outstanding work',
    body:
      'Filter actions by status or assignment and identify which items remain open, are in progress or have been completed.',
  },
];

const faqs = [
  {
    question: 'What is corrective action tracking software?',
    answer:
      'Corrective action tracking software helps organisations record issues that need follow-up, assign responsibility, set due dates and monitor progress. It gives teams a structured way to see which actions remain open, which are being worked on and which have been completed.',
  },
  {
    question: 'How do compliance teams track corrective actions?',
    answer:
      'A practical process is to record each action with a clear title and description, connect it to the relevant compliance requirement, assign an owner, set a due date and update its status as work progresses. A central action register makes outstanding work easier to review.',
  },
  {
    question: 'Can I assign corrective actions to team members?',
    answer:
      'Yes. ComplianceTracker lets you assign an action to a member of your workspace. The action register displays the responsible person, and you can filter actions to review assigned and unassigned work.',
  },
  {
    question: 'Can corrective actions be linked to compliance requirements?',
    answer:
      'Yes. You can associate an action with a requirement in your compliance register. This helps keep the follow-up work connected to the compliance obligation it relates to.',
  },
  {
    question: 'How can I track completion of corrective actions?',
    answer:
      'ComplianceTracker provides three action statuses: Open, In Progress and Completed. You can update a status from the action register and review counts of open, in-progress and completed actions.',
  },
  {
    question: 'Can I see which corrective actions are overdue?',
    answer:
      'Yes. Actions with a due date earlier than today that have not been completed are identified as overdue. The action area also provides an overdue count so outstanding deadlines are easier to spot.',
  },
  {
    question: 'Can I search and filter the action register?',
    answer:
      'Yes. You can search recorded actions and filter the register by status or assignment. This helps when reviewing a particular action, responsible person or group of outstanding items.',
  },
  {
    question: 'Is corrective action tracking the same as a full CAPA system?',
    answer:
      'Not necessarily. Corrective action tracking focuses on recording follow-up work, assigning responsibility, setting deadlines and monitoring completion. More specialised CAPA systems may include additional processes such as formal root-cause analysis, approval stages and effectiveness verification. ComplianceTracker focuses on practical corrective action tracking as part of a wider business compliance workspace.',
  },
];

export default function CorrectiveActionTrackingPage() {
  return (
    <PublicPageLayout
      eyebrow="Corrective action tracking software"
      title="Track Corrective Actions from Assignment to Completion"
      description="Record compliance issues, assign responsible people, set due dates and monitor follow-up work in one shared workspace. ComplianceTracker helps your team keep corrective actions organised and connected to the requirements they support."
    >
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A clearer way to manage follow-up work
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Know what needs fixing, who is responsible and what is still outstanding.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            Identifying a compliance issue is only part of the work. Someone
            needs to take responsibility, understand what needs to be done and
            complete the follow-up within an agreed timeframe.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker gives your team a central place to record
            corrective actions, connect them to relevant requirements and
            monitor progress through to completion.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Get started for free
            </Link>
            <Link
              href="/track-compliance-requirements"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-900"
            >
              Explore requirement tracking
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-[0_12px_40px_rgba(15,75,45,0.07)] sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
                Action tracking overview
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-950">
                Corrective action register
              </h3>
            </div>
            <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
              Workspace
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { label: 'Open', value: '08', tone: 'bg-amber-50 text-amber-700 border-amber-100' },
              { label: 'In progress', value: '05', tone: 'bg-blue-50 text-blue-700 border-blue-100' },
              { label: 'Completed', value: '12', tone: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
              { label: 'Overdue', value: '03', tone: 'bg-rose-50 text-rose-700 border-rose-100' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-medium text-slate-500">
                  {item.label}
                </p>
                <p className={`mt-2 text-2xl font-bold tracking-tight ${item.tone.split(' ')[1]}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900">
                Example action
              </p>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                In Progress
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-800">
              Review and update internal procedure
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
              <div>
                <p className="text-xs text-slate-400">Responsible</p>
                <p className="mt-1 text-xs font-medium text-slate-700">
                  Assigned team member
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Due date</p>
                <p className="mt-1 text-xs font-medium text-slate-700">
                  Recorded deadline
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-5 text-slate-500">
            Illustrative example of action tracking information
          </p>
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="corrective-action-workflow"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            How corrective action tracking works
          </p>
          <h2
            id="corrective-action-workflow"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            A straightforward process for managing corrective actions.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Give each item a clear record, connect it to the relevant
            requirement, identify who is responsible and keep its progress
            visible until the work is complete.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {workflow.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_8px_28px_rgba(15,45,32,0.05)] sm:p-7"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-emerald-800">
                {item.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="corrective-action-capabilities"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Corrective action tracking features
          </p>
          <h2
            id="corrective-action-capabilities"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            The details your team needs to keep actions moving.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A useful corrective action tracking system should make the
            responsibility, deadline and current status of each item easy to
            understand. ComplianceTracker brings these details into one
            structured register.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {capabilities.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_5px_24px_rgba(15,45,32,0.035)] transition hover:-translate-y-1 hover:border-emerald-200 sm:p-7"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-emerald-800">
                {item.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-[0.9fr_1.1fr]"
        aria-labelledby="connected-compliance"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Connected compliance records
          </p>
          <h2
            id="connected-compliance"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Keep corrective actions connected to the requirements behind them.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Corrective work is easier to understand when it has context.
            Linking an action to a compliance requirement helps your team see
            which obligation the follow-up relates to.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Supporting documents can also be organised in the compliance
            evidence area and associated with relevant requirements, keeping
            the wider compliance record together.
          </p>
          <Link
            href="/track-compliance-requirements"
            className="mt-5 inline-flex text-sm font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
          >
            Learn about compliance requirement tracking
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            How records relate
          </p>
          <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Compliance requirement
            </p>
            <h3 className="mt-2 font-semibold text-slate-950">
              Maintain an up-to-date internal policy
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The requirement recorded in your compliance register.
            </p>
          </div>
          <div className="flex justify-center py-3">
            <div className="h-7 w-px bg-emerald-300" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Linked corrective action
            </p>
            <h3 className="mt-2 font-semibold text-slate-950">
              Review and update the policy
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                In Progress
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Assigned owner
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Due date
              </span>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-5 text-slate-500">
            Example of a requirement and its related follow-up action
          </p>
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="corrective-action-use-cases"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Practical business use cases
          </p>
          <h2
            id="corrective-action-use-cases"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Where corrective action tracking can help.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Teams can use a shared action register to organise different kinds
            of compliance follow-up and make outstanding work easier to
            coordinate.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {examples.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="corrective-action-reporting"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
              Visibility and reporting
            </p>
            <h2
              id="corrective-action-reporting"
              className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
            >
              See the status of your corrective work at a glance.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Reviewing individual action records is important, but teams also
              need an overview of the work across their workspace.
              ComplianceTracker provides action counts and reporting for
              open, in-progress, completed and overdue items.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Use these summaries to understand how much follow-up work
              remains and where overdue actions may need attention.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,45,32,0.05)] sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-950">
                Action status overview
              </h3>
              <span className="text-xs text-slate-500">
                Illustrative
              </span>
            </div>
            <div className="mt-7 space-y-5">
              {[
                { label: 'Open', value: '32%', width: '32%', bar: 'bg-amber-400' },
                { label: 'In Progress', value: '20%', width: '20%', bar: 'bg-blue-500' },
                { label: 'Completed', value: '48%', width: '48%', bar: 'bg-emerald-600' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-700">
                      {item.label}
                    </span>
                    <span className="font-semibold tabular-nums text-slate-900">
                      {item.value}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.bar}`}
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 rounded-xl border border-rose-100 bg-rose-50 p-4">
              <p className="text-sm font-semibold text-rose-800">
                Overdue actions need attention
              </p>
              <p className="mt-1 text-xs leading-5 text-rose-700">
                Identify incomplete actions with due dates that have passed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="corrective-action-faqs"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2
            id="corrective-action-faqs"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Corrective action tracking FAQs
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <article key={faq.question} className="py-6">
              <h3 className="text-base font-semibold text-slate-950">
                {faq.question}
              </h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl bg-emerald-950 px-6 py-9 text-white sm:px-10 sm:py-11">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
          Bring follow-up work into one place
        </p>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Give every corrective action a clear owner and deadline.
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/80">
              Organise compliance actions, monitor progress and keep
              outstanding work visible in your shared workspace.
            </p>
          </div>
          <Link
            href="/signup"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-50"
          >
            Get started for free
          </Link>
        </div>
      </section>

      <p className="mt-10 text-sm leading-7 text-slate-600">
        Explore the wider{' '}
        <Link
          href="/compliance-tracker-software"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          compliance tracker software
        </Link>
        , learn how to{' '}
        <Link
          href="/track-compliance-requirements"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          track compliance requirements
        </Link>
        {' '}or review the full set of{' '}
        <Link
          href="/features"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          ComplianceTracker features
        </Link>
        .
      </p>
    </PublicPageLayout>
  );
}
