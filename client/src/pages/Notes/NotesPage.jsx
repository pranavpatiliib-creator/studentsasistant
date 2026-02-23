import { useEffect, useMemo, useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';

function NotesPage() {
  const [folder, setFolder] = useState({ name: '', subject: '', description: '' });
  const [noteForm, setNoteForm] = useState({ title: '', subject: '', folder: '' });
  const [file, setFile] = useState(null);
  const [folders, setFolders] = useState([]);
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError('');

    try {
      const [folderRes, notesRes] = await Promise.all([api.get('/notes/folders'), api.get('/notes')]);
      setFolders(folderRes.data);
      setNotes(notesRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load notes data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createFolder = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      await api.post('/notes/folders', folder);
      setFolder({ name: '', subject: '', description: '' });
      await loadData();
      setStatus('Folder created successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Folder creation failed.');
    } finally {
      setSaving(false);
    }
  };

  const uploadNote = async (event) => {
    event.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    Object.entries(noteForm).forEach(([key, value]) => formData.append(key, value));

    setSaving(true);
    setError('');

    try {
      await api.post('/notes/upload', formData);
      setNoteForm({ title: '', subject: '', folder: '' });
      setFile(null);
      await loadData();
      setStatus('Note uploaded successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Note upload failed.');
    } finally {
      setSaving(false);
    }
  };

  const performSearch = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (!search.trim()) {
        await loadData();
        return;
      }

      const response = await api.get(`/notes/search?q=${encodeURIComponent(search.trim())}`);
      setNotes(response.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Search failed.');
    }
  };

  const hasNotes = useMemo(() => notes.length > 0, [notes]);

  return (
    <>
      <PageHero
        kicker="Notes Management"
        title="Organize Notes by Subject"
        subtitle="Create folders, upload study material, and search notes instantly."
        tags={['Local/Cloud Ready', 'Fast Search', 'Download Friendly']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={createFolder}>
          <h3>Create Subject Folder</h3>
          <div className="field-stack">
            <label>
              Folder Name
              <input value={folder.name} onChange={(e) => setFolder({ ...folder, name: e.target.value })} required />
            </label>
            <label>
              Subject
              <input value={folder.subject} onChange={(e) => setFolder({ ...folder, subject: e.target.value })} required />
            </label>
            <label>
              Description
              <textarea value={folder.description} onChange={(e) => setFolder({ ...folder, description: e.target.value })} />
            </label>
          </div>
          <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Create Folder'}</button>
        </form>

        <form className="card" onSubmit={uploadNote}>
          <h3>Upload Study Note</h3>
          <div className="field-stack">
            <label>
              Title
              <input value={noteForm.title} onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })} />
            </label>
            <label>
              Subject
              <input value={noteForm.subject} onChange={(e) => setNoteForm({ ...noteForm, subject: e.target.value })} required />
            </label>
            <label>
              Folder
              <input value={noteForm.folder} onChange={(e) => setNoteForm({ ...noteForm, folder: e.target.value })} />
            </label>
            <label>
              File
              <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
            </label>
          </div>
          <button type="submit" disabled={saving}>{saving ? 'Uploading...' : 'Upload Note'}</button>
        </form>
      </section>

      <section className="card">
        <form className="inline-form" onSubmit={performSearch}>
          <input
            placeholder="Search by title, subject, folder, or tag"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="module-grid two-up">
        <article className="card">
          <h3>Folders ({folders.length})</h3>
          <div className="list">
            {folders.length ? folders.map((item) => (
              <div key={item._id} className="item">
                <strong>{item.name}</strong>
                <span>{item.subject}</span>
                {item.description ? <p>{item.description}</p> : null}
              </div>
            )) : <p className="status">No folders created yet.</p>}
          </div>
        </article>

        <article className="card">
          <h3>Uploaded Notes ({notes.length})</h3>
          {loading ? <p className="status">Loading notes...</p> : null}
          <div className="list">
            {hasNotes ? notes.map((item) => (
              <div key={item._id} className="item split-row">
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subject} | {item.folder}</span>
                </div>
                <a className="link-btn" href={`${api.defaults.baseURL}/notes/download/${item._id}`} target="_blank" rel="noreferrer">
                  Download
                </a>
              </div>
            )) : !loading ? <p className="status">No notes available for this search.</p> : null}
          </div>
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default NotesPage;
