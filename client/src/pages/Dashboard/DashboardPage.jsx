import PageHero from '../../components/common/PageHero';

const modules = [
  {
    title: 'Document & PDF Suite',
    description: 'Convert, merge, split, compress, lock, and unlock files from one console.',
    output: '10+ tool actions',
  },
  {
    title: 'Notes Organizer',
    description: 'Create subject folders, upload notes, and retrieve them quickly with search.',
    output: 'Organized academic repository',
  },
  {
    title: 'AI Notes Generator',
    description: 'Generate structured English/Marathi notes with exam-focused sections.',
    output: 'Revision-ready content',
  },
  {
    title: 'Assignment AI Tutor',
    description: 'Get step-by-step explanations for theory, numerical, and programming questions.',
    output: 'Short or detailed answers',
  },
  {
    title: 'Planner Workspace',
    description: 'Track assignment deadlines, exam dates, and revision activities.',
    output: 'Status-driven planning',
  },
  {
    title: 'Career & Integrity Tools',
    description: 'Build resume PDFs and run basic plagiarism checks with downloadable reports.',
    output: 'Submission-ready artifacts',
  },
];

const highlights = [
  { metric: '9', label: 'Integrated Modules' },
  { metric: '20+', label: 'REST API Endpoints' },
  { metric: '2', label: 'Language Modes (EN/MR)' },
];

function DashboardPage() {
  return (
    <>
      <PageHero
        kicker="Platform Overview"
        title="Unified Student Productivity Hub"
        subtitle="Designed for college mini-project demos with clean architecture and production-style UX."
        tags={['Responsive UI', 'No Login Flow', 'AI + Document Tools']}
      />

      <section className="metric-grid">
        {highlights.map((item) => (
          <article className="metric-card" key={item.label}>
            <strong>{item.metric}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="module-grid">
        {modules.map((module) => (
          <article key={module.title} className="card module-card">
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <div className="module-footer">{module.output}</div>
          </article>
        ))}
      </section>
    </>
  );
}

export default DashboardPage;
