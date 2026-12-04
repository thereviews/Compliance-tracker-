import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle =
  'Compliance Tracker Software | ComplianceTracker';

const pageDescription =
  'Manage compliance requirements, organise evidence, assign corrective actions and track licence renewals, deadlines and reports in one workspace.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/compliance-tracker-software',
  },
  keywords: [
    'compliance tracker software',
    'compliance tracking software',
    'business compliance software',
    'compliance management software',
    'compliance tracking tool',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/compliance-tracker-software',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const capabilities = [
  {
    number: '01',
    title: 'Compliance register',
    body:
      'Record business obligations and internal requirements in a structured register. Keep descriptions, categories, statuses, responsible people and review dates organised together.',
  },
  {
    number: '02',
    title: 'Documents and evidence',
    body:
      'Upload policies, procedures, certificates and other supporting documents. Associate evidence with relevant compliance requirements so records and supporting files stay connected.',
  },
  {
    number: '03',
    title: 'Corrective action tracking',
    body:
      'Turn compliance gaps and outstanding issues into actions. Assign responsible people, set due dates and monitor progress as work moves towards completion.',
  },
  {
    number: '04',
    title: 'Licences and renewals',
    body:
      'Maintain separate records for business licences, operating permits, insurance policies and professional certifications. Track expiry dates and upcoming renewal deadlines.',
  },
  {
    number: '05',
    title: 'Deadlines and reminders',
    body:
      'Keep important review dates and deadlines visible. Email reminders help responsible people follow up on upcoming requirements, corrective actions and renewals.',
  },
  {
    number: '06',
    title: 'Reports and activity history',
    body:
      'Review compliance statuses and outstanding work through workspace summaries and reports. Activity history provides a record of actions performed in the workspace.',
  },
];

const workflow = [
  {
    number: '01',
    title: 'Record your requirements',
    body:
      'Build a central register of the obligations and internal requirements your organisation needs to monitor.',
  },
  {
    number: '02',
    title: 'Organise supporting evidence',
    body:
      'Upload relevant documents and associate them with the requirements they support.',
  },
  {
    number: '03',
    title: 'Assign and manage actions',
    body:
      'Give follow-up work an owner and due date, then monitor its progress in the workspace.',
  },
  {
    number: '04',
    title: 'Monitor renewals and review dates',
    body:
      'Track licence and renewal records separately, receive reminders and review your compliance position.',
  },
];

const useCases = [
  {
    title: 'Managing business obligations',
    body:
      'Keep operational, regulatory and internal requirements in one register instead of relying on disconnected lists.',
  },
  {
    title: 'Organising compliance documentation',
    body:
      'Connect policies, certificates and other supporting documents to the requirements they relate to.',
  },
  {
    title: 'Following up on compliance issues',
    body:
      'Give corrective work clear ownership and deadlines so outstanding items can be monitored.',
  },
  {
    title: 'Keeping track of renewals',
    body:
      'Monitor business licences, insurance policies, permits and professional certifications with separate expiry records.',
  },
];

const faqs = [
  {
    question: 'What is compliance tracker software?',
    answer:
      'Compliance tracker software helps organisations record, organise and monitor business compliance requirements. Depending on the product, it can bring together a compliance register, supporting documents, corrective actions, deadlines, renewal records, reminders and reporting.',
  },
  {
    question: 'What can I manage with ComplianceTracker?',
    answer:
      'ComplianceTracker provides a central compliance register, document and evidence management, corrective action tracking, separate licence and renewal records, deadline reminders, reports and workspace activity history.',
  },
  {
    question: 'Can I track business licences and insurance renewals?',
    answer:
      'Yes. The Licences and Renewals area supports records for business licences, operating permits, insurance policies, professional certifications, training certificates and other renewal-related items. You can record expiry dates and receive renewal reminders.',
  },
  {
    question: 'Does the software support corrective actions?',
    answer:
      'Yes. You can record corrective actions, assign responsibility, set due dates and monitor progress as outstanding work is followed up.',
  },
  {
    question: 'Can a team use the same compliance tracker?',
    answer:
      'Yes. ComplianceTracker provides a shared workspace with team roles and assigned responsibilities, helping team members work from the same compliance records.',
  },
  {
    question: 'Is ComplianceTracker suitable for every organisation?',
    answer:
      'The product is designed to help businesses organise requirements, evidence, actions and renewal dates. The suitability of any compliance tool depends on your organisation’s requirements, processes and the level of functionality you need.',
  },
  {
    question: 'How is compliance tracker software different from a spreadsheet?',
    answer:
      'A spreadsheet can store compliance information, but a dedicated tracker provides structured areas for requirements, evidence, corrective actions, renewals and activity history. The right choice depends on the size and complexity of your tracking process.',
  },
];

export default function ComplianceTrackerSoftwarePage() {
  return (
    <PublicPageLayout
      eyebrow="Compliance management software"
      title="Compliance Tracker Software"
      description="Bring business requirements, supporting evidence, corrective actions and renewal dates into one shared workspace. ComplianceTracker helps your team organise compliance work, assign responsibility and keep important deadlines visible."
    >
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A connected compliance workspace
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Keep compliance requirements and follow-up work connected.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            Managing business compliance involves more than keeping a list of
            obligations. Teams also need to organise supporting documents,
            assign responsibility, follow up on issues and monitor important
            review and renewal dates.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker brings these activities together in a structured
            workspace, giving your team a clearer way to record requirements
            and understand what needs attention.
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

        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-[0_12px_40px_rgba(15,75,45,0.07)] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Your compliance workspace
          </p>
          <div className="mt-6 space-y-3">
            {[
              ['Compliance register', 'Requirements, categories and statuses'],
              ['Documents and evidence', 'Supporting records connected to requirements'],
              ['Corrective actions', 'Assigned owners and due dates'],
              ['Licences and renewals', 'Expiry records and renewal reminders'],
              ['Reports and activity', 'Compliance summaries and recorded changes'],
            ].map(([title, detail], index) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-xl border border-emerald-900/[0.07] bg-white p-4 shadow-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="software-workflow"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            How compliance tracking works
          </p>
          <h2
            id="software-workflow"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            From recording requirements to reviewing progress.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A useful compliance tracking process connects the records your
            organisation maintains with the people, documents and follow-up
            work behind them.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {workflow.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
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
        aria-labelledby="software-capabilities"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Software capabilities
          </p>
          <h2
            id="software-capabilities"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Tools for the everyday work of business compliance.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker connects the main parts of compliance tracking
            in one workspace, from maintaining requirements to managing
            outstanding actions and renewal dates.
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
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="software-use-cases"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Practical business use cases
          </p>
          <h2
            id="software-use-cases"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            What can you use a compliance tracker to manage?
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            The software supports several connected parts of a business
            compliance process. Your workspace can reflect the requirements
            and records relevant to your organisation.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {useCases.map((item) => (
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
        className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-2"
        aria-labelledby="choosing-software"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Choosing a compliance tool
          </p>
          <h2
            id="choosing-software"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950"
          >
            What should you look for in compliance tracker software?
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The right software should support the way your organisation
            actually manages its obligations. Consider the records you need
            to maintain, how responsibilities are assigned and how your team
            follows up on outstanding work.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Evaluation checklist
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
            {[
              'A structured register for requirements and statuses.',
              'Clear responsibility and ownership for follow-up work.',
              'Documents and evidence connected to relevant records.',
              'Corrective action tracking with owners and due dates.',
              'Separate records for licences and renewal deadlines.',
              'Useful reminders, reports and activity history.',
              'Shared access and appropriate workspace roles.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="software-faqs"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2
            id="software-faqs"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Compliance tracker software FAQs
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
          Bring your compliance work together
        </p>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              A clearer way to manage business compliance.
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/80">
              Organise requirements, evidence, actions and renewal records
              in one shared compliance workspace.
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
        Explore the full set of{' '}
        <Link
          href="/features"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          ComplianceTracker features
        </Link>
        , learn{' '}
        <Link
          href="/how-it-works"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          how the workspace works
        </Link>
        , or compare your options in our guide to a{' '}
        <Link
          href="/compliance-tracker-spreadsheet-alternative"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          compliance tracker spreadsheet alternative
        </Link>
        .
      </p>
    </PublicPageLayout>
  );
}
