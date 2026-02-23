import { useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

function ResumePage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    summary: '',
    skills: '',
    template: 'classic',
  });
  const [profileId, setProfileId] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        education: [],
        projects: [],
      };

      const response = await api.post('/resumes', payload);
      setProfileId(response.data._id);
      setStatus('Resume profile saved. You can export PDF now.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save resume profile.');
    } finally {
      setSaving(false);
    }
  };

  const exportPdf = async () => {
    if (!profileId) return;

    try {
      const response = await api.get(`/resumes/export/${profileId}`, { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'resume.pdf';
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus('Resume PDF downloaded successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Resume export failed.');
    }
  };

  return (
    <>
      <PageHero
        kicker="Career Toolkit"
        title="Resume Builder"
        subtitle="Capture profile details, choose a template style, and export a professional PDF."
        tags={['Template Based', 'Auto Fill', 'PDF Export']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={saveProfile}>
          <h3>Profile Form</h3>
          <div className="field-stack">
            <label>
              Full Name
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </label>
            <label>
              Phone
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            </label>
            <label>
              Template
              <select value={form.template} onChange={(e) => setForm({ ...form, template: e.target.value })}>
                <option value="classic">Classic</option>
                <option value="modern">Modern</option>
                <option value="minimal">Minimal</option>
              </select>
            </label>
            <label>
              Professional Summary
              <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
            </label>
            <label>
              Skills (comma separated)
              <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
            </label>
          </div>

          <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Resume Profile'}</button>
        </form>

        <article className="card">
          <h3>Export Panel</h3>
          <p className="status">
            Save profile first. Then export your resume as a PDF for submissions.
          </p>
          <div className="preview-card">
            <p><strong>Name:</strong> {form.fullName || 'Candidate Name'}</p>
            <p><strong>Email:</strong> {form.email || 'email@example.com'}</p>
            <p><strong>Phone:</strong> {form.phone || 'Contact number'}</p>
            <p><strong>Template:</strong> {form.template}</p>
          </div>
          <button type="button" className="secondary" onClick={exportPdf} disabled={!profileId}>
            Export PDF
          </button>
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default ResumePage;
