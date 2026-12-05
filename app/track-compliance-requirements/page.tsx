import Link from 'next/link';
import type { Metadata } from 'next';
import PublicPageLayout from '../components/PublicPageLayout';

const pageTitle =
  'Track Compliance Requirements | ComplianceTracker';

const pageDescription =
  'Track business compliance requirements, assign responsibilities, organise evidence, manage deadlines and monitor outstanding actions in one workspace with ComplianceTracker.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/track-compliance-requirements',
  },
  keywords: [
    'track compliance requirements',
    'compliance requirements tracker',
    'compliance requirements tracking',
    'compliance requirements management',
    'business compliance requirements',
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/track-compliance-requirements',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
};

const trackingSteps = [
  {
    number: '01',
    title: 'Record each requirement',
    body:
      'Create a structured record for each business obligation or internal requirement your organisation needs to manage. Keep its description, category, current status and review information together.',
  },
  {
    number: '02',
    title: 'Assign responsibility',
    body:
      'Make ownership clear by assigning requirements to the people responsible for monitoring them. Your team can work from shared records instead of relying on separate lists or informal instructions.',
  },
  {
    number: '03',
    title: 'Connect evidence and actions',
    body:
      'Keep supporting documents associated with the relevant requirements. When something needs attention, create a corrective action, assign an owner and set a due date.',
  },
  {
    number: '04',
    title: 'Review progress and deadlines',
    body:
      'Monitor statuses, review dates and outstanding work from one workspace. Use reminders and reports to help your team keep important follow-up visible.',
  },
];

const capabilities = [
  {
    number: '01',
    title: 'A central compliance register',
    body:
      'Maintain a structured list of business requirements in one place. Record descriptions, categories, statuses, responsible people and review dates so the information needed to manage each requirement stays together.',
  },
  {
    number: '02',
    title: 'Clear ownership and responsibility',
    body:
      'Assign requirements and follow-up work to team members. Make it easier to see who is responsible for an item and give your team a shared view of the work that needs attention.',
  },
  {
    number: '03',
    title: 'Supporting documents and evidence',
    body:
      'Upload policies, procedures, certificates and other supporting files. Associate evidence with relevant requirements so your records and the documents that support them remain connected.',
  },
  {
    number: '04',
    title: 'Corrective action tracking',
    body:
      'Record issues and outstanding work as corrective actions. Assign an owner, set a due date and monitor progress as your team follows up on the work.',
  },
  {
    number: '05',
    title: 'Review dates and reminders',
    body:
      'Keep important review dates and deadlines visible. Email reminders help responsible people follow up on upcoming requirements, actions and renewal dates.',
  },
  {
    number: '06',
    title: 'Separate licence and renewal records',
    body:
      'Track business licences, operating permits, insurance policies, professional certifications and other renewal-related records separately, with expiry dates and renewal reminders.',
  },
  {
    number: '07',
    title: 'Reports and activity history',
    body:
      'Review compliance statuses and outstanding work through workspace summaries and reports. Activity history helps you see recorded actions and changes across the workspace.',
  },
];

const commonChallenges = [
  {
    title: 'Requirements are scattered',
    body:
      'Information spread across spreadsheets, documents, emails and individual folders makes it harder to maintain a consistent view of what the organisation needs to manage.',
  },
  {
    title: 'Nobody is sure who owns an item',
    body:
      'When responsibility is informal or recorded separately, follow-up can become unclear. Requirements need visible ownership so people understand what they are expected to monitor.',
  },
  {
    title: 'Evidence is difficult to connect',
    body:
      'A document may exist somewhere in a shared drive, but finding the right file and understanding which requirement it supports can take additional effort.',
  },
  {
    title: 'Deadlines depend on manual checks',
    body:
      'Review dates, action due dates and renewal deadlines can be overlooked when people rely on memory or regularly check separate calendars and lists.',
  },
  {
    title: 'Outstanding work is hard to follow',
    body:
      'A requirement may need corrective work before it can be considered complete. Without a connected action and follow-up process, it can be difficult to monitor progress.',
  },
  {
    title: 'The overall position is unclear',
    body:
      'When records are maintained in different places, getting an up-to-date view of statuses, overdue work and upcoming deadlines can require manual checking.',
  },
];

const requirementExamples = [
  {
    title: 'Business and operational requirements',
    body:
      'Record the obligations and internal requirements your organisation needs to monitor, including their descriptions, current status and review dates.',
  },
  {
    title: 'Policies and supporting documentation',
    body:
      'Keep policies, procedures, certificates and other supporting documents organised and connected to the requirements they relate to.',
  },
  {
    title: 'Reviews and corrective work',
    body:
      'Track requirements that need review, record outstanding issues and assign corrective actions with clear owners and due dates.',
  },
  {
    title: 'Licences, permits and renewals',
    body:
      'Maintain separate expiry records for business licences, operating permits, insurance policies and other renewal-related items.',
  },
];

const faqs = [
  {
    question: 'What does it mean to track compliance requirements?',
    answer:
      'Tracking compliance requirements means keeping an organised record of the obligations and internal requirements a business needs to manage. It involves recording each requirement, monitoring its status, assigning responsibility, maintaining supporting evidence and following up on reviews, deadlines and outstanding actions.',
  },
  {
    question: 'How can a business track compliance requirements?',
    answer:
      'A business can use a structured compliance register to record its requirements, assign responsible people, maintain statuses and review dates, connect supporting documents and track corrective actions. A shared workspace can make it easier for a team to monitor this information together.',
  },
  {
    question: 'What information should a compliance requirements tracker include?',
    answer:
      'A useful tracker should provide a place to record each requirement, its description, category, status, responsible person and review date. It should also help organise supporting evidence, outstanding actions and important deadlines.',
  },
  {
    question: 'Can I assign people to compliance requirements?',
    answer:
      'Yes. ComplianceTracker supports assigned responsibility within a shared workspace. Requirements and corrective actions can have responsible people so your team can see who is expected to monitor or follow up on the work.',
  },
  {
    question: 'Can I attach evidence to a compliance requirement?',
    answer:
      'Yes. You can upload supporting documents and associate evidence with relevant compliance requirements. This helps keep the record and its supporting files connected rather than relying on separate document references.',
  },
  {
    question: 'How do I keep track of outstanding compliance issues?',
    answer:
      'Outstanding work can be recorded as corrective actions. You can assign an owner, set a due date and monitor progress as the work is followed up.',
  },
  {
    question: 'Can I track compliance deadlines and review dates?',
    answer:
      'ComplianceTracker helps you keep requirement review dates, corrective action due dates and renewal deadlines visible. Email reminders help responsible people follow up on upcoming dates.',
  },
  {
    question: 'Can I track licences and permits as well?',
    answer:
      'Yes. The separate Licences and Renewals area supports records for business licences, operating permits, insurance policies, professional certifications, training certificates and other renewal-related items. You can record expiry dates and receive renewal reminders.',
  },
  {
    question: 'Can a team manage compliance requirements together?',
    answer:
      'Yes. ComplianceTracker provides a shared workspace with team roles and assigned responsibilities. Team members can work from the same compliance records, documents and follow-up actions.',
  },
  {
    question: 'Is a spreadsheet enough to track compliance requirements?',
    answer:
      'A spreadsheet may be sufficient for a small register maintained by one person. As requirements, documents, responsibilities and deadlines grow, a dedicated tracker can provide a more structured way to manage records, evidence, corrective actions and renewal information together.',
  },
  {
    question: 'Does ComplianceTracker automatically identify new regulatory requirements?',
    answer:
      'No. ComplianceTracker is designed to help your organisation record and manage the requirements it identifies. It does not automatically monitor regulatory changes or determine which new requirements apply to your business.',
  },
];

export default function TrackComplianceRequirementsPage() {
  return (
    <PublicPageLayout
      eyebrow="Business compliance tracking"
      title="Track Compliance Requirements in One Workspace"
      description="Keep business compliance requirements organised, assign responsibility, connect supporting evidence and monitor deadlines and outstanding actions. ComplianceTracker gives your team one shared workspace for managing compliance work."
    >
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Bring your requirements together
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Know what needs to be managed, who is responsible and what needs attention.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-600">
            Tracking compliance requirements involves more than creating a list. Each requirement needs a clear record, a current status and someone responsible for monitoring it. Supporting documents, review dates and follow-up work also need to stay organised.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            When this information is spread across different spreadsheets, folders and email conversations, maintaining an accurate picture can become difficult. ComplianceTracker brings these parts of the process into one shared workspace.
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
            A connected tracking process
          </p>
          <div className="mt-6 space-y-3">
            {[
              ['Requirements', 'A central register of what needs to be managed'],
              ['Responsibility', 'People assigned to monitor and follow up'],
              ['Evidence', 'Supporting documents connected to records'],
              ['Actions', 'Outstanding work with owners and due dates'],
              ['Reviews', 'Statuses, reminders and reporting'],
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
        aria-labelledby="tracking-challenges"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            The challenge of staying organised
          </p>
          <h2
            id="tracking-challenges"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Compliance requirements are difficult to manage when the information is disconnected.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A business may already have the information it needs, but that does not always mean it has a reliable way to monitor it. Requirements, supporting files, assigned people and deadlines can end up in different places, making routine follow-up harder than it needs to be.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {commonChallenges.map((item) => (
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
        aria-labelledby="tracking-process"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A practical tracking workflow
          </p>
          <h2
            id="tracking-process"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            How to track compliance requirements from start to follow-up
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A consistent process helps turn a collection of obligations into manageable work. Start by recording what needs to be monitored, then make ownership, evidence and follow-up part of the same workflow.
          </p>
        </div>

        <ol className="mt-9 grid gap-5 sm:grid-cols-2">
          {trackingSteps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_5px_24px_rgba(15,45,32,0.035)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-950">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="mt-20 border-t border-slate-200 pt-16"
        aria-labelledby="requirements-examples"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            What you can keep track of
          </p>
          <h2
            id="requirements-examples"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Keep different parts of your compliance work connected.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            Every organisation has its own set of requirements and internal processes. ComplianceTracker provides a structured place to record the items your business needs to monitor and organise the supporting work around them.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {requirementExamples.map((item, index) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_5px_24px_rgba(15,45,32,0.035)] sm:p-7"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-emerald-800">
                0{index + 1}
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
        aria-labelledby="capabilities-heading"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            ComplianceTracker capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            More than a list of compliance requirements
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            A useful compliance tracker needs to support the work surrounding each requirement. ComplianceTracker connects records with evidence, responsibilities, corrective actions, deadlines and renewal information.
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
        className="mt-20 grid gap-8 border-t border-slate-200 pt-16 lg:grid-cols-2"
        aria-labelledby="tracking-visibility"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            From individual records to a shared view
          </p>
          <h2
            id="tracking-visibility"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950"
          >
            See what is being managed and what still needs attention.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Tracking requirements is an ongoing process. Records need to be reviewed, supporting information kept organised and outstanding work followed up. A shared workspace helps your team refer to the same information instead of assembling updates from separate sources.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            ComplianceTracker brings requirement statuses, actions, evidence and renewal records into connected areas, with reports and activity history to help you review work across the workspace.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            A more organised way to follow up
          </p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">
            Keep the important details visible.
          </h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
            {[
              'Requirements recorded in one central register.',
              'Statuses and review dates maintained with each record.',
              'Responsible people assigned to requirements and actions.',
              'Supporting documents associated with relevant records.',
              'Corrective actions monitored with owners and due dates.',
              'Renewal deadlines and upcoming reminders kept visible.',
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
        aria-labelledby="tracking-faqs"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Common questions
          </p>
          <h2
            id="tracking-faqs"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
          >
            Compliance requirements tracking FAQs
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
              Give your team a clearer way to track compliance requirements.
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/80">
              Organise requirements, assign responsibility, connect evidence and keep follow-up work visible in one shared workspace.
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
        , learn more about{' '}
        <Link
          href="/compliance-tracker-software"
          className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
        >
          compliance tracker software
        </Link>
        {' '}or see how to move from a spreadsheet with our{' '}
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
