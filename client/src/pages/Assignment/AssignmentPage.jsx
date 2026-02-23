import { useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

function AssignmentPage() {
  const [form, setForm] = useState({
    question: '',
    subject: '',
    questionType: 'theory',
    language: 'en',
    format: 'detailed',
  });
  const [solution, setSolution] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const solve = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/assignments/solve', form);
      setSolution(response.data);
      setStatus('Solution generated successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to generate solution.');
    } finally {
      setLoading(false);
    }
  };

  const download = async () => {
    if (!solution?._id) return;

    try {
      const response = await api.get(`/assignments/download/${solution._id}`, { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'assignment-solution.txt';
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus('Solution file downloaded.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Download failed.');
    }
  };

  return (
    <>
      <PageHero
        kicker="AI Tutor"
        title="Assignment Solver"
        subtitle="Get short or detailed step-by-step explanations while following academic integrity."
        tags={['Theory/Numerical/Programming', 'EN/MR', 'Downloadable Solution']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={solve}>
          <h3>Question Input</h3>
          <p className="status">Use for learning only. Submit your own final work.</p>
          <div className="field-stack">
            <label>
              Subject
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
            </label>
            <label>
              Question Type
              <select value={form.questionType} onChange={(e) => setForm({ ...form, questionType: e.target.value })}>
                <option value="theory">Theory</option>
                <option value="numerical">Numerical</option>
                <option value="programming">Programming</option>
              </select>
            </label>
            <label>
              Answer Style
              <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}>
                <option value="short">Short</option>
                <option value="detailed">Detailed</option>
              </select>
            </label>
            <label>
              Language
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                <option value="en">English</option>
                <option value="mr">Marathi</option>
              </select>
            </label>
            <label>
              Question
              <textarea value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} required />
            </label>
          </div>
          <button type="submit" disabled={loading}>{loading ? 'Generating...' : 'Generate Solution'}</button>
        </form>

        <article className="card">
          <h3>Solution Output</h3>
          {solution ? (
            <>
              <pre className="result-box">{solution.solution}</pre>
              {solution.steps?.length ? (
                <div className="list compact">
                  {solution.steps.map((step, index) => (
                    <div key={`${step}-${index}`} className="item">
                      <strong>Step {index + 1}</strong>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              <p className="status">{solution.disclaimer}</p>
              <button type="button" className="secondary" onClick={download}>Download Solution</button>
            </>
          ) : (
            <p className="status">Generated explanation will appear here.</p>
          )}
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default AssignmentPage;
