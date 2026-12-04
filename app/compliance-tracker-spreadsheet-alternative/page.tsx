import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle =
  'Compliance Tracker Spreadsheet Alternative | ComplianceTracker';

const pageDescription =
  'Outgrowing your compliance tracking spreadsheet? See how ComplianceTracker helps organise requirements, evidence, corrective actions, renewals and deadlines in one shared workspace.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/compliance-tracker-spreadsheet-alternative',
  },
  keywords: [
    'compliance tracker spreadsheet',
    'compliance tracking spreadsheet',
    'compliance tracker Excel',
    'compliance management spreadsheet',
    'spreadsheet alternative for compliance',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/compliance-tracker-spreadsheet-alternative',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const comparison = [
  {
    area: 'Compliance records',
    spreadsheet:
      'Maintain rows, columns and formulas yourself as requirements change.',
    tracker:
      'Keep requirements in a structured compliance register with recorded statuses and review dates.',
  },
  {
    area: 'Responsibility',
    spreadsheet:
      'Add names to cells and rely on people to check who owns each item.',
    tracker:
      'Assign responsibility within the shared workspace so ownership is visible.',
  },
  {
    area: 'Supporting documents',
    spreadsheet:
      'Store files separately and maintain links or references manually.',
    tracker:
      'Upload supporting documents and associate evidence with relevant requirements.',
  },
  {
    area: 'Corrective actions',
    spreadsheet:
      'Create additional columns or sheets to follow up on issues and outstanding work.',
    tracker:
      'Record actions, assign owners, set due dates and monitor progress.',
  },
  {
    area: 'Licences and renewals',
    spreadsheet:
      'Manually maintain expiry dates and check them regularly.',
    tracker:
      'Keep separate licence and renewal records with expiry dates and renewal reminders.',
  },
  {
    area: 'Reminders',
    spreadsheet:
      'Depend on manual checks, calendar entries or separately configured automation.',
    tracker:
      'Use deadline reminders to help responsible people follow up on upcoming requirements, actions and renewals.',
  },
  {
    area: 'Activity history',
    spreadsheet:
      'Version history may show file changes, but can be harder to interpret as a record of compliance work.',
    tracker:
      'Review workspace activity history to see recorded actions, who performed them and when.',
  },
];

const capabilities = [
  {
    number: '01',
    title: 'A central compliance register',
    body:
      'Record business obligations and internal requirements in one structured place. Keep descriptions, categories, statuses, responsible people and review dates together.',
  },
  {
    number: '02',
    title: 'Evidence connected to requirements',
    body:
      'Upload policies, procedures, certificates and other supporting files. Associate evidence with the relevant compliance records instead of relying on disconnected file references.',
  },
  {
    number: '03',
    title: 'Actions with clear ownership',
    body:
      'Turn issues and outstanding work into corrective actions. Assign an owner, set a due date and track progress through to follow-up.',
  },
  {
    number: '04',
    title: 'Separate licence and renewal tracking',
    body:
      'Maintain records for business licences, permits, insurance policies and professional certifications, with important expiry dates and renewal reminders.',
  },
  {
    number: '05',
    title: 'Deadlines and reminders',
    body:
      'Keep upcoming review dates and deadlines visible. Reminders help your team follow up instead of depending entirely on someone remembering to check a spreadsheet.',
  },
  {
    number: '06',
    title: 'Reports and activity history',
    body:
      'Review compliance statuses and outstanding work through summary views and reports. Use the activity history to understand recorded changes across the workspace.',
  },
];

const faqs = [
  {
    question: 'Can I use Excel as a compliance tracker?',
    answer:
      'Yes. A spreadsheet can be a practical starting point for a small number of requirements, especially when one person maintains it. As records, deadlines, documents and responsibilities grow, keeping everything accurate can require more manual coordination.',
  },
  {
    question: 'What is a compliance tracker spreadsheet alternative?',
    answer:
      'It is a dedicated tool for recording and managing compliance requirements without relying entirely on manually maintained spreadsheets. ComplianceTracker brings a compliance register, supporting evidence, corrective actions, renewal records, reminders and activity history into one workspace.',
  },
  {
    question: 'Can ComplianceTracker manage licences and insurance renewals?',
    answer:
      'Yes. The Licences and Renewals area lets you record business licences, permits, insurance policies, professional certifications and other renewal-related records, including their expiry dates. Renewal reminders help your team prepare for upcoming deadlines.',
  },
  {
    question: 'Can I import my existing Excel compliance spreadsheet?',
    answer:
      'The current workflow does not promise an automatic Excel spreadsheet import. You can use your existing spreadsheet as a reference when setting up records in ComplianceTracker, then upload relevant supporting documents to the appropriate areas.',
  },
  {
    question: 'Is a dedicated compliance tracker better than a spreadsheet?',
    answer:
      'It depends on how your organisation works. A spreadsheet may be sufficient for a simple list maintained by one person. Dedicated software can be more practical when several people need shared visibility, assigned responsibilities, connected evidence, corrective actions, renewal tracking and reminders.',
  },
];

export default function SpreadsheetAlternativePage() {
  return (
    <PublicPageLayout
      eyebrow="A better way to manage compliance"
      title="Looking for a better alternative to a compliance tracker spreadsheet?"
      description="Spreadsheets can help you get started, but keeping requirements, evidence, actions, owners and renewal dates aligned takes ongoing manual work. ComplianceTracker brings these parts of business compliance into one shared workspace."
    >
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Beyond spreadsheets
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Your compliance process should be more than a collection of cells.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            A compliance tracking spreadsheet can work well when your register is small and easy to maintain. But as your organisation adds requirements, people, supporting documents and deadlines, the spreadsheet can become another thing someone has to manage.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker gives your team a dedicated place to record what needs to be done, who is responsible, which documents support the work and what needs attention next.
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
            One connected workspace
          </p>
          <div className="mt-6 space-y-3">
            {[
              ['Compliance register', 'Requirements and review dates'],
              ['Documents and evidence', 'Supporting files in context'],
              ['Corrective actions', 'Owners, due dates and progress'],
              ['Licences and renewals', 'Expiry dates and reminders'],
              ['Reports and activity', 'Progress and recorded changes'],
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

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="spreadsheet-challenges">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Where spreadsheets become difficult
          </p>
          <h2 id="spreadsheet-challenges" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            The challenge is keeping everything up to date.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Excel and Google Sheets are flexible tools. The difficulty is not that a spreadsheet cannot hold compliance information. It is that the team must maintain the structure, links, follow-ups and checks around that information.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {[
            ['Manual updates', 'Statuses, owners and review dates need to be maintained consistently.'],
            ['Scattered evidence', 'Supporting documents can end up in separate folders, emails or shared drives.'],
            ['Unclear ownership', 'A name in a cell does not always make follow-up responsibility clear.'],
            ['Missed deadlines', 'Important dates can be overlooked when people rely on manual checks.'],
            ['Disconnected actions', 'Issues and corrective work may be tracked on separate sheets or lists.'],
            ['Limited shared visibility', 'Different versions and editing habits can make it harder to understand the current position.'],
          ].map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="comparison-heading">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Compare your options
          </p>
          <h2 id="comparison-heading" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Compliance tracking spreadsheet vs dedicated software
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Both approaches can store information. The difference is how much of the ongoing compliance workflow your team must coordinate manually.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-50">
                  <th className="w-[19%] px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">Area</th>
                  <th className="w-[40%] px-5 py-4 text-sm font-semibold text-slate-700">Spreadsheet approach</th>
                  <th className="w-[41%] px-5 py-4 text-sm font-semibold text-emerald-900">ComplianceTracker</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((item) => (
                  <tr key={item.area} className="border-t border-slate-100 align-top">
                    <th scope="row" className="px-5 py-4 text-sm font-semibold text-slate-900">
                      {item.area}
                    </th>
                    <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                      {item.spreadsheet}
                    </td>
                    <td className="bg-emerald-50/40 px-5 py-4 text-sm leading-6 text-slate-700">
                      {item.tracker}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">
          Spreadsheet capabilities depend on how a file is designed, maintained and automated. This comparison focuses on the workflows provided within ComplianceTracker.
        </p>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="capabilities-heading">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            What you get instead
          </p>
          <h2 id="capabilities-heading" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            A purpose-built workspace for everyday compliance management
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Replace disconnected tracking routines with connected records and practical follow-up tools.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {capabilities.map((item) => (
            <article key={item.number} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_5px_24px_rgba(15,45,32,0.035)] transition hover:-translate-y-1 hover:border-emerald-200 sm:p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-emerald-800">{item.number}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-2" aria-labelledby="when-to-switch">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            When a spreadsheet is enough
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            You may not need dedicated software yet.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            A spreadsheet can remain a sensible choice when you have a short list of requirements, one person maintains the records and deadlines are easy to oversee. There is no need to add a new tool if your current process is working reliably.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            When it may be time to switch
          </p>
          <h2 id="when-to-switch" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            Your process is growing beyond a spreadsheet.
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
            {[
              'Several people need to share responsibility.',
              'Requirements need owners, statuses and review dates.',
              'Evidence needs to stay connected to the relevant records.',
              'Issues and corrective actions need consistent follow-up.',
              'Licences, permits and insurance policies have important renewal dates.',
              'You want a clearer view of progress and workspace activity.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="migration-heading">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Getting started
          </p>
          <h2 id="migration-heading" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Moving from a compliance spreadsheet to a shared workspace
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            You do not have to rethink your entire compliance process at once. Start with the records that matter most, then build out your workspace as your team gets comfortable with it.
          </p>
        </div>

        <ol className="mt-9 grid gap-5 sm:grid-cols-2">
          {[
            ['Review your current register', 'Identify the requirements, owners, statuses and review dates that need to be carried forward.'],
            ['Set up your requirements', 'Create the relevant records in the ComplianceTracker register and assign responsibility.'],
            ['Organise supporting documents', 'Upload relevant policies, certificates and other evidence, associating them with the appropriate records.'],
            ['Add actions and renewal dates', 'Record outstanding corrective work and set up separate licence or renewal records where needed.'],
          ].map(([title, body], index) => (
            <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-xs leading-6 text-slate-500">
          The current setup process involves creating records in the workspace; automatic spreadsheet importing is not currently advertised.
        </p>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="spreadsheet-faqs">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2 id="spreadsheet-faqs" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Compliance tracker spreadsheet FAQs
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

      <section className="mt-16 rounded-3xl bg-emerald-950 px-6 py-9 text-white sm:px-10 sm:py-11">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
          Make compliance easier to coordinate
        </p>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to move beyond spreadsheet-based tracking?
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/80">
              Bring requirements, evidence, actions and renewal records together in one shared compliance workspace.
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
        Explore the full set of <Link href="/features" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">ComplianceTracker features</Link> or see <Link href="/how-it-works" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">how the workspace works</Link>.
      </p>
    </PublicPageLayout>
  );
}
