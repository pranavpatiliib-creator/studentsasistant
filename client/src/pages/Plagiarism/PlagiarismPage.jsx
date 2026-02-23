import { useMemo, useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

function PlagiarismPage() {
  const [text, setText] = useState('');
  const [report, setReport] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const check = async (event) => {
    event.preventDefault();
    setChecking(true);
    setError('');

    try {
      const response = await api.post('/plagiarism/check', { text });
      setReport(response.data);
      setStatus('Report generated successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Plagiarism check failed.');
    } finally {
      setChecking(false);
    }
  };

  const download = async () => {
    if (!report?._id) return;

    try {
      const response = await api.get(`/plagiarism/download/${report._id}`, { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'plagiarism-report.txt';
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus('Report downloaded.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Download failed.');
    }
  };

  const similarity = useMemo(() => report?.similarityPercent || 0, [report]);

  return (
    <>
      <PageHero
        kicker="Submission Integrity"
        title="Basic Plagiarism Checker"
        subtitle="Analyze assignment text, review matching snippets, and download a report."
        tags={['Similarity Score', 'Copied Text Highlight', 'Report Export']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={check}>
          <h3>Input Text</h3>
          <div className="field-stack">
            <label>
              Assignment Content
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste assignment content here..."
                required
              />
            </label>
          </div>
          <button type="submit" disabled={checking}>{checking ? 'Analyzing...' : 'Analyze Similarity'}</button>
        </form>

        <article className="card">
          <h3>Report Summary</h3>
          {report ? (
            <>
              <div className="score-ring" aria-label="Similarity score">
                <div className="score-fill" style={{ width: `${Math.min(similarity, 100)}%` }} />
              </div>
              <p className="status">Similarity: <strong>{similarity}%</strong></p>

              <div className="list">
                {report.matches?.length ? report.matches.map((match, index) => (
                  <div key={`${match.source}-${index}`} className="item">
                    <strong>{match.source}</strong>
                    <p>{match.matchedText}</p>
                  </div>
                )) : <p className="status">No significant matches detected.</p>}
              </div>

              <button type="button" className="secondary" onClick={download}>
                Download Report
              </button>
            </>
          ) : (
            <p className="status">Your similarity report will appear here after analysis.</p>
          )}
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default PlagiarismPage;
