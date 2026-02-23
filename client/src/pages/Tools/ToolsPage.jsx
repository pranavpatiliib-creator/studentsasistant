import { useMemo, useState } from 'react';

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

const fileRules = {
  'word-to-pdf': { accept: '.docx', extensions: ['.docx'], multiple: false, message: 'Word to PDF accepts only .docx files.' },
  'pdf-to-word': { accept: '.pdf', extensions: ['.pdf'], multiple: false, message: 'PDF to Word accepts only .pdf files.' },
  'excel-to-pdf': { accept: '.xls,.xlsx', extensions: ['.xls', '.xlsx'], multiple: false, message: 'Excel to PDF accepts .xls or .xlsx files.' },
  'ppt-to-pdf': { accept: '.ppt', extensions: ['.ppt'], multiple: false, message: 'PPT to PDF accepts only .ppt files.' },
  'image-to-pdf': { accept: '.png,.jpg,.jpeg', extensions: ['.png', '.jpg', '.jpeg'], multiple: false, message: 'Image to PDF accepts .png, .jpg, or .jpeg files.' },
  compress: { accept: '.pdf', extensions: ['.pdf'], multiple: false, message: 'PDF compressor accepts only .pdf files.' },
  merge: { accept: '.pdf', extensions: ['.pdf'], multiple: true, minFiles: 2, message: 'Merge PDF requires at least two .pdf files.' },
  split: { accept: '.pdf', extensions: ['.pdf'], multiple: false, message: 'Split PDF accepts only .pdf files.' },
  lock: { accept: '.pdf', extensions: ['.pdf'], multiple: false, message: 'Lock PDF accepts only .pdf files.' },
  unlock: { accept: '.pdf', extensions: ['.pdf'], multiple: false, message: 'Unlock PDF accepts only .pdf files.' },
};

const getExtension = (fileName = '') => {
  const index = fileName.lastIndexOf('.');
  if (index === -1) return '';
  return fileName.slice(index).toLowerCase();
};

const isValidSelection = (tool, selectedFiles) => {
  const rule = fileRules[tool];
  if (!rule || !selectedFiles.length) return true;

  if (!rule.multiple && selectedFiles.length > 1) {
    return false;
  }

  if (rule.minFiles && selectedFiles.length < rule.minFiles) {
    return false;
  }

  return selectedFiles.every((file) => rule.extensions.includes(getExtension(file.name)));
};

function ToolsPage() {
  const [tool, setTool] = useState('word-to-pdf');
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState(null);
  const [expression, setExpression] = useState('sin(30) + log(100)');
  const [calcResult, setCalcResult] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);

  const activeRule = useMemo(() => fileRules[tool], [tool]);
  const apiBaseUrl = api.defaults.baseURL || '';

  const onToolChange = (value) => {
    setTool(value);
    setFiles([]);
    setResult(null);
    setError('');
    setStatus('');
  };

  const onFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    setFiles(selectedFiles);

    if (!isValidSelection(tool, selectedFiles)) {
      setError(fileRules[tool].message);
      return;
    }

    setError('');
  };

  const runTool = async (event) => {
    event.preventDefault();

    if (!files.length) {
      setError('Please select file(s) first.');
      return;
    }

    if (!isValidSelection(tool, files)) {
      setError(fileRules[tool].message);
      return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    setRunning(true);
    setError('');

    try {
      const response = await api.post(`/documents/tool/${tool}`, formData);
      setResult(response.data);
      setStatus('Document tool completed successfully. Use the download button below.');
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
        tags={['10 PDF Tools', 'Validated Uploads', 'Download Output']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={runTool}>
          <h3>Document & PDF Tools</h3>
          <div className="field-stack">
            <label>
              Select Tool
              <select value={tool} onChange={(e) => onToolChange(e.target.value)}>
                {toolOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label>
              Choose Files
              <input
                type="file"
                multiple={activeRule.multiple}
                accept={activeRule.accept}
                onChange={onFileChange}
                required
              />
            </label>
          </div>

          <button type="submit" disabled={running}>{running ? 'Processing...' : 'Run Tool'}</button>
          <p className="status">Allowed type(s): {activeRule.accept}</p>
          {files.length ? <p className="status">Selected: {files.map((file) => file.name).join(', ')}</p> : null}
          {result ? <p className="status">Job status: {result.job.status}</p> : null}

          {result?.downloads?.length ? (
            <div className="list">
              {result.downloads.map((item) => (
                <div key={item.index} className="item split-row">
                  <span>{item.fileName}</span>
                  <a className="link-btn" href={`${apiBaseUrl}${item.url}`} target="_blank" rel="noreferrer">
                    Download
                  </a>
                </div>
              ))}
            </div>
          ) : null}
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
