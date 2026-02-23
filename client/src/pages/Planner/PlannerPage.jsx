import { useEffect, useState } from 'react';

import PageHero from '../../components/common/PageHero';
import StatusBanner from '../../components/common/StatusBanner';
import api from '../../services/api';
import { formatDate } from '../../utils/date';

function PlannerPage() {
  const [reminderForm, setReminderForm] = useState({ title: '', subject: '', dueDate: '', priority: 'medium' });
  const [examForm, setExamForm] = useState({ examName: '', subject: '', examDate: '' });
  const [reminders, setReminders] = useState([]);
  const [exams, setExams] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    setError('');

    try {
      const [reminderRes, examRes] = await Promise.all([api.get('/reminders'), api.get('/exam-plans')]);
      setReminders(reminderRes.data);
      setExams(examRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load planner data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addReminder = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await api.post('/reminders', reminderForm);
      setReminderForm({ title: '', subject: '', dueDate: '', priority: 'medium' });
      await loadData();
      setStatus('Reminder added successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add reminder.');
    }
  };

  const addExam = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await api.post('/exam-plans', {
        ...examForm,
        revisionTasks: examForm.examDate
          ? [{ date: examForm.examDate, topic: 'Complete revision round 1', status: 'pending' }]
          : [],
      });
      setExamForm({ examName: '', subject: '', examDate: '' });
      await loadData();
      setStatus('Exam plan created successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create exam plan.');
    }
  };

  return (
    <>
      <PageHero
        kicker="Planning"
        title="Assignment Reminder + Exam Planner"
        subtitle="Capture deadlines, manage priorities, and structure revision cycles."
        tags={['Deadline Tracking', 'Revision Planning', 'Status Monitoring']}
      />

      <section className="module-grid two-up">
        <form className="card" onSubmit={addReminder}>
          <h3>Add Assignment Reminder</h3>
          <div className="field-stack">
            <label>
              Task Title
              <input value={reminderForm.title} onChange={(e) => setReminderForm({ ...reminderForm, title: e.target.value })} required />
            </label>
            <label>
              Subject
              <input value={reminderForm.subject} onChange={(e) => setReminderForm({ ...reminderForm, subject: e.target.value })} />
            </label>
            <label>
              Due Date
              <input type="date" value={reminderForm.dueDate} onChange={(e) => setReminderForm({ ...reminderForm, dueDate: e.target.value })} required />
            </label>
            <label>
              Priority
              <select value={reminderForm.priority} onChange={(e) => setReminderForm({ ...reminderForm, priority: e.target.value })}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
          <button type="submit">Add Reminder</button>
        </form>

        <form className="card" onSubmit={addExam}>
          <h3>Create Exam Plan</h3>
          <div className="field-stack">
            <label>
              Exam Name
              <input value={examForm.examName} onChange={(e) => setExamForm({ ...examForm, examName: e.target.value })} required />
            </label>
            <label>
              Subject
              <input value={examForm.subject} onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })} required />
            </label>
            <label>
              Exam Date
              <input type="date" value={examForm.examDate} onChange={(e) => setExamForm({ ...examForm, examDate: e.target.value })} required />
            </label>
          </div>
          <button type="submit">Create Plan</button>
        </form>
      </section>

      <section className="module-grid two-up">
        <article className="card">
          <h3>Upcoming Reminders ({reminders.length})</h3>
          {loading ? <p className="status">Loading reminders...</p> : null}
          <div className="list">
            {reminders.length ? reminders.map((item) => (
              <div key={item._id} className="item">
                <strong>{item.title}</strong>
                <span>{item.subject || 'General'} | {formatDate(item.dueDate)}</span>
                <div className="tag-row">
                  <span className="chip subtle">{item.priority}</span>
                  <span className="chip">{item.status}</span>
                </div>
              </div>
            )) : !loading ? <p className="status">No reminders added yet.</p> : null}
          </div>
        </article>

        <article className="card">
          <h3>Exam Schedule ({exams.length})</h3>
          {loading ? <p className="status">Loading exam plans...</p> : null}
          <div className="list">
            {exams.length ? exams.map((item) => (
              <div key={item._id} className="item">
                <strong>{item.examName}</strong>
                <span>{item.subject} | {formatDate(item.examDate)}</span>
                <span className="status">Revision tasks: {item.revisionTasks?.length || 0}</span>
              </div>
            )) : !loading ? <p className="status">No exam plan created yet.</p> : null}
          </div>
        </article>
      </section>

      <StatusBanner type="success" message={status} />
      <StatusBanner type="error" message={error} />
    </>
  );
}

export default PlannerPage;
