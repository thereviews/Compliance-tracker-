import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle = 'Compliance Renewal Tracker | ComplianceTracker';

const pageDescription =
  'Track business licences, insurance, operating permits and certifications with expiry dates, assigned owners and renewal reminders in one compliance workspace.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/compliance-renewal-tracker',
  },
  keywords: [
    'compliance renewal tracker',
    'business renewal tracker',
    'licence renewal tracking',
    'permit renewal tracker',
    'compliance expiry reminders',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/compliance-renewal-tracker',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const recordDetails = [
  {
    title: 'Identify each record',
    body:
      'Give each licence, policy, permit or certificate a clear name and category so your renewal register is easy to understand.',
  },
  {
    title: 'Keep key dates and references',
    body:
      'Record the issuing authority, reference number, issue date and expiry date alongside the renewal record.',
  },
  {
    title: 'Assign responsibility',
    body:
      'Associate a responsible person with a renewal so someone can follow up before its expiry date.',
  },
  {
    title: 'Keep supporting records connected',
    body:
      'Link a renewal to a relevant compliance requirement and supporting evidence where those records exist.',
  },
];

const faqs = [
  {
    question: 'What is a compliance renewal tracker?',
    answer:
      'A compliance renewal tracker helps an organisation keep track of business licences, permits, insurance policies and certifications that need to be renewed. It records important details and expiry dates, shows which items need attention and helps people follow up before deadlines pass.',
  },
  {
    question: 'What types of renewals can I track?',
    answer:
      'ComplianceTracker supports business licences, insurance, operating permits, professional certifications, training certificates and other renewal-related records. It is designed for business compliance records rather than vehicle registration or personal driving licences.',
  },
  {
    question: 'Can I assign someone to a renewal?',
    answer:
      'Yes. A renewal record can have a responsible person so ownership is clear. If no person is selected, the workspace owner is used for reminder delivery.',
  },
  {
    question: 'When are renewal reminders sent?',
    answer:
      'Email reminders are scheduled 30, 7 and 1 day before the expiry date, on the expiry date and after the record becomes overdue. This helps responsible people follow up at key points in the renewal timeline.',
  },
  {
    question: 'Can I see which renewals are approaching or overdue?',
    answer:
      'Yes. Renewal records are grouped by status, including Active, Expiring soon and Expired. Records without a recognised expiry date can also be identified as Unknown.',
  },
  {
    question: 'Can I connect a renewal to a compliance requirement?',
    answer:
      'Yes. You can optionally link a renewal record to an existing compliance requirement and associate supporting evidence. This helps keep the renewal record connected to the wider compliance work it supports.',
  },
  {
    question: 'Can I upload a document to create a renewal record?',
    answer:
      'Yes. You can upload a renewal document and use AI-assisted extraction to identify details such as the document title, category, issuing authority, reference number and dates. You can review and edit the extracted information before saving the record.',
  },
  {
    question: 'Does ComplianceTracker automatically renew licences or permits?',
    answer:
      'No. ComplianceTracker helps you record renewal information, monitor expiry dates and send reminders. It does not submit renewal applications, issue licences or automatically renew documents on your behalf.',
  },
];

export default function ComplianceRenewalTrackerPage() {
  return (
    <PublicPageLayout
      eyebrow="Business compliance renewals"
      title="Keep Compliance Renewals on Track"
      description="Track business licences, insurance policies, operating permits and certifications in one organised register. Record expiry dates, assign responsibility and get reminders before important renewals are due."
    >
      <section className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A clearer view of upcoming expiries
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Know what is active, what is approaching and what needs attention.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            Renewal dates are easy to lose across email threads, shared folders and spreadsheets. When records are spread across different places, it can be difficult to see what is coming due or who should follow up.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            ComplianceTracker gives business renewal records their own place in your compliance workspace, separate from general supporting evidence. Keep the details together and review renewal status from one register.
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
              Illustrative renewal register
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Example records and statuses
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b border-slate-100 p-4 sm:gap-3 sm:p-5">
            {[
              ['Active', '12', 'bg-emerald-50 text-emerald-800'],
              ['Expiring soon', '4', 'bg-amber-50 text-amber-800'],
              ['Expired', '2', 'bg-rose-50 text-rose-800'],
            ].map(([label, count, style]) => (
              <div key={label} className="rounded-xl border border-slate-100 p-3">
                <p className="text-[11px] leading-4 text-slate-500 sm:text-xs">{label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{count}</p>
                <span className={`mt-2 inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${style}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="divide-y divide-slate-100">
            {[
              ['Business operating licence', 'Business Licence', '18 Aug 2027', 'Active'],
              ['Public liability cover', 'Insurance', '22 Dec 2026', 'Expiring soon'],
              ['Professional certificate', 'Certification', '04 Nov 2026', 'Expired'],
            ].map(([name, category, date, status]) => (
              <div key={name} className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
                  <p className="mt-1 text-xs text-slate-500">{category}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs font-medium text-slate-700">{date}</p>
                  <span className={`mt-1 inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${
                    status === 'Active'
                      ? 'bg-emerald-50 text-emerald-800'
                      : status === 'Expired'
                        ? 'bg-rose-50 text-rose-800'
                        : 'bg-amber-50 text-amber-800'
                  }`}>
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:px-6">
            Illustrative content — not live workspace data
          </p>
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="renewal-records">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Your renewal records
          </p>
          <h2 id="renewal-records" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            More than a list of expiry dates.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Each renewal record can hold the information your team needs to identify the document, understand its validity and know who is responsible for following up.
          </p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {recordDetails.map((item, index) => (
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
            Renewal reminders
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Get notified at important points before expiry.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A renewal deadline should not depend on someone remembering to check a spreadsheet. Scheduled email reminders help bring upcoming dates to the attention of the person responsible.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Reminder schedule
          </p>
          <div className="mt-6 space-y-4">
            {[
              ['30 days before', 'An early prompt to begin preparing for renewal.'],
              ['7 days before', 'A follow-up as the expiry date gets closer.'],
              ['1 day before', 'A reminder shortly before the deadline.'],
              ['On the expiry date', 'A notification when the record reaches its expiry date.'],
              ['After expiry', 'An overdue reminder to highlight a date that has passed.'],
            ].map(([time, detail], index) => (
              <div key={time} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-emerald-800 shadow-sm">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{time}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="renewal-types">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            What you can track
          </p>
          <h2 id="renewal-types" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Keep different business renewals in one register.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Maintain separate records for the licences, policies, permits and certifications your organisation needs to keep current.
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Business licences', 'Track business licence details and expiry dates.'],
            ['Insurance policies', 'Keep policy references and renewal dates visible.'],
            ['Operating permits', 'Monitor permits issued by relevant authorities.'],
            ['Professional certifications', 'Record certification details and validity dates.'],
            ['Training certificates', 'Keep track of certificates that need renewal.'],
            ['Other records', 'Add other renewal-related items relevant to your organisation.'],
          ].map(([title, body]) => (
            <article key={title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Connected compliance records
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Keep renewals connected to the work they support.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A licence or certificate may relate to a wider business requirement. ComplianceTracker lets you connect renewal records to existing requirements and supporting evidence, rather than treating every expiry date as an isolated item.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Your team can manage renewal dates alongside its compliance register, documents and evidence, corrective actions and reports in the same workspace.
          </p>
        </div>
        <div className="space-y-3">
          {[
            ['Compliance requirements', 'Connect a renewal to the requirement it supports.'],
            ['Documents and evidence', 'Associate relevant supporting files with the record.'],
            ['Responsible people', 'Make ownership visible for renewal follow-up.'],
            ['Reports and workspace activity', 'Review renewal statuses alongside other compliance work.'],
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

      <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="renewal-faqs">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2 id="renewal-faqs" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Compliance renewal tracker FAQs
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
        brings requirements, evidence and follow-up work together, or explore the{' '}
        <Link href="/features" className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950">
          full set of features
        </Link>.
      </p>
    </PublicPageLayout>
  );
}
