import { useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

function AINotesPage() {
  const [form, setForm] = useState({ topic: '', subject: '', language: 'en', examFocus: 'University exam' });
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/ai-notes/generate', form);
      setNote(response.data);
      setStatus('AI notes generated and saved.');
    } catch (err) {
      setError(err?.response?.data?.message || 'AI generation failed.');
    } finally {
      setLoading(false);
    }
  };

  const exportPdf = async () => {
    if (!note?._id) return;

    try {
      setStatus('Preparing PDF export...');
      const response = await api.get(`/ai-notes/export/${note._id}`, { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `ai-note-${note.topic}.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus('PDF downloaded.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Export failed.');
    }
  };

  return (
    <>
      <PageHero
        kicker="AI Learning"
        title="Exam-Oriented Notes Generator"
        subtitle="Enter topic and subject to generate structured study notes in English or Marathi."
        tags={['Bilingual Output', 'PDF Export', 'Saved Notes']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={generate}>
          <h3>Generate Notes</h3>
          <div className="field-stack">
            <label>
              Topic
              <input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} required />
            </label>
            <label>
              Subject
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
            </label>
            <label>
              Language
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                <option value="en">English</option>
                <option value="mr">Marathi</option>
              </select>
            </label>
            <label>
              Exam Focus
              <input value={form.examFocus} onChange={(e) => setForm({ ...form, examFocus: e.target.value })} />
            </label>
          </div>
          <button type="submit" disabled={loading}>{loading ? 'Generating...' : 'Generate AI Notes'}</button>
        </form>

        <article className="card">
          <h3>Generated Output</h3>
          {note ? (
            <>
              <p className="status">Topic: {note.topic} | Subject: {note.subject}</p>
              <pre className="result-box">{note.content}</pre>
              <button type="button" className="secondary" onClick={exportPdf}>
                Export as PDF
              </button>
            </>
          ) : (
            <p className="status">Your generated notes will appear here.</p>
          )}
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default AINotesPage;
