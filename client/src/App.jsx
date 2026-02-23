import { NavLink, Route, Routes, useLocation } from 'react-router-dom';

import DashboardPage from './pages/Dashboard/DashboardPage';
import NotesPage from './pages/Notes/NotesPage';
import AINotesPage from './pages/Notes/AINotesPage';
import AssignmentPage from './pages/Assignment/AssignmentPage';
import ToolsPage from './pages/Tools/ToolsPage';
import PlannerPage from './pages/Planner/PlannerPage';
import ResumePage from './pages/Resume/ResumePage';
import PlagiarismPage from './pages/Plagiarism/PlagiarismPage';

const links = [
  { to: '/', label: 'Dashboard', caption: 'Platform overview' },
  { to: '/notes', label: 'Notes Organizer', caption: 'Upload and search notes' },
  { to: '/ai-notes', label: 'AI Notes', caption: 'Generate exam-focused notes' },
  { to: '/assignments', label: 'Assignment Tutor', caption: 'Step-by-step AI solver' },
  { to: '/tools', label: 'Document Tools', caption: 'PDF suite + calculator' },
  { to: '/planner', label: 'Planner', caption: 'Deadlines and exams' },
  { to: '/resume', label: 'Resume Builder', caption: 'Build and export resume' },
  { to: '/plagiarism', label: 'Plagiarism Check', caption: 'Similarity and report' },
];

const routeMeta = {
  '/': { title: 'Student Operations Center', subtitle: 'All academic tools in one workspace' },
  '/notes': { title: 'Notes Organizer', subtitle: 'Manage subject folders and note assets' },
  '/ai-notes': { title: 'AI Notes Generator', subtitle: 'Generate bilingual exam-oriented summaries' },
  '/assignments': { title: 'Assignment Solver', subtitle: 'Guided learning with integrity disclaimer' },
  '/tools': { title: 'Document & Calculation Tools', subtitle: 'PDF transformations and scientific expressions' },
  '/planner': { title: 'Task & Exam Planner', subtitle: 'Track deadlines and revision schedule' },
  '/resume': { title: 'Resume Studio', subtitle: 'Create professional profile and export PDF' },
  '/plagiarism': { title: 'Plagiarism Checker', subtitle: 'Estimate similarity and download report' },
};

function App() {
  const location = useLocation();
  const meta = routeMeta[location.pathname] || routeMeta['/'];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-pill">Student Tools Assistant</span>
          <h1>Academic Workspace</h1>
          <p>Professional all-in-one web platform for student productivity.</p>
        </div>

        <nav className="nav-stack" aria-label="Main Navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className="nav-link">
              <span className="nav-label">{link.label}</span>
              <span className="nav-caption">{link.caption}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="chip">No Login Mode</span>
          <span className="chip subtle">Mini Project Ready</span>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">AI-Powered Student Tools Assistant</p>
            <h2>{meta.title}</h2>
            <p>{meta.subtitle}</p>
          </div>
          <div className="topbar-meta">
            <span className="chip">Web App</span>
            <span className="chip subtle">{new Date().toLocaleDateString()}</span>
          </div>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/ai-notes" element={<AINotesPage />} />
            <Route path="/assignments" element={<AssignmentPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/plagiarism" element={<PlagiarismPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
