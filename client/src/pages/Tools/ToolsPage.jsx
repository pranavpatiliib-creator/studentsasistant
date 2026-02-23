import { useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

const toolOptions = [
  { value: 'word-to-pdf', label: 'Word to PDF' },
  { value: 'pdf-to-word', label: 'PDF to Word' },
  { value: 'excel-to-pdf', label: 'Excel to PDF' },
  { value: 'ppt-to-pdf', label: 'PPT to PDF' },
  { value: 'image-to-pdf', label: 'Image to PDF' },
  { value: 'compress', label: 'PDF Compressor' },
  { value: 'merge', label: 'Merge PDF' },
  { value: 'split', label: 'Split PDF' },
  { value: 'lock', label: 'Lock PDF' },
  { value: 'unlock', label: 'Unlock PDF' },
];

function ToolsPage() {
  const [tool, setTool] = useState('word-to-pdf');
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState(null);
  const [expression, setExpression] = useState('sin(30) + log(100)');
  const [calcResult, setCalcResult] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);

  const runTool = async (event) => {
    event.preventDefault();
    if (!files.length) return;

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    setRunning(true);
    setError('');

    try {
      const response = await api.post(`/documents/tool/${tool}`, formData);
      setResult(response.data);
      setStatus('Document tool completed successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Document operation failed.');
    } finally {
      setRunning(false);
    }
  };

  const runCalculator = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const response = await api.post('/calculator', { expression });
      setCalcResult(response.data.result);
    } catch (err) {
      setError(err?.response?.data?.message || 'Calculation failed.');
    }
  };

  return (
    <>
      <PageHero
        kicker="Utility Workspace"
        title="Document Suite + Scientific Calculator"
        subtitle="Execute PDF transformations and evaluate advanced math expressions from one page."
        tags={['10 PDF Tools', 'Multi-file Support', 'Engineering Calculator']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={runTool}>
          <h3>Document & PDF Tools</h3>
          <div className="field-stack">
            <label>
              Select Tool
              <select value={tool} onChange={(e) => setTool(e.target.value)}>
                {toolOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label>
              Choose Files
              <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files || []))} required />
            </label>
          </div>
          <button type="submit" disabled={running}>{running ? 'Processing...' : 'Run Tool'}</button>
          {files.length ? <p className="status">Selected: {files.map((file) => file.name).join(', ')}</p> : null}
          {result ? <p className="status">Job status: {result.job.status}</p> : null}
        </form>

        <form className="card" onSubmit={runCalculator}>
          <h3>Scientific Calculator</h3>
          <p className="status">Supports: sin(), cos(), tan(), log(), ln(), sqrt(), and ^</p>
          <div className="field-stack">
            <label>
              Expression
              <input value={expression} onChange={(e) => setExpression(e.target.value)} />
            </label>
          </div>
          <button type="submit">Calculate</button>
          {calcResult !== null ? <p className="status">Result: {String(calcResult)}</p> : null}
        </form>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default ToolsPage;
