import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import api from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import ModuleTag from '../components/ModuleTag';
import { formatSalary, JOB_TYPE_COLORS, EXPERIENCE_LEVELS } from '../utils/constants';
import toast from 'react-hot-toast';

function ApplyModal({ job, onClose, onApplied }) {
  const [form, setForm] = useState({ cover_letter: '', cv_url: '' });
  const [loading, setLoading] = useState(false);

  // Pre-fetch profile CV
  useEffect(() => {
    api.get('/profile').then((res) => {
      if (res.data.profile?.cv_url) setForm((f) => ({ ...f, cv_url: res.data.profile.cv_url }));
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/applications/jobs/${job.id}`, form);
      toast.success('Application submitted!');
      onApplied();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Application failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-lg shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Apply for {job.title}</h2>
            <p className="text-sm text-slate-400 mt-0.5">{job.company_name}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors ml-4">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">CV / Resume URL</label>
            <input
              type="url"
              className="input"
              placeholder="https://drive.google.com/your-cv.pdf"
              value={form.cv_url}
              onChange={(e) => setForm({ ...form, cv_url: e.target.value })}
            />
            <p className="text-xs text-slate-500 mt-1">Paste a link to your CV (Google Drive, Dropbox, etc.) or leave blank to use your profile CV.</p>
          </div>
          <div>
            <label className="label">Cover letter <span className="text-slate-500 font-normal">(optional)</span></label>
            <textarea
              className="textarea"
              placeholder="Tell the employer why you're a great fit for this ServiceNow role..."
              value={form.cover_letter}
              onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
              rows={5}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApply, setShowApply] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then((res) => setJob(res.data.job))
      .catch(() => navigate('/jobs'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!job) return null;

  const typeColor = JOB_TYPE_COLORS[job.job_type] || '';
  const expLabel = EXPERIENCE_LEVELS.find((e) => e.value === job.experience_level)?.label || job.experience_level;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/jobs" className="text-sm text-slate-400 hover:text-white transition-colors mb-6 inline-flex items-center gap-1">
        ← Back to jobs
      </Link>

      <div className="lg:grid lg:grid-cols-3 lg:gap-8 mt-4">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-lg font-bold text-brand shrink-0">
                {(job.company_name || 'E')[0]}
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">{job.title}</h1>
                <p className="text-slate-400">{job.company_name} · {job.location}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColor}`}>
                {job.job_type.replace('-', ' ')}
              </span>
              {job.is_remote && (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300">Remote</span>
              )}
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-700 text-slate-300">
                {expLabel}
              </span>
            </div>

            {(job.salary_min || job.salary_max) && (
              <p className="text-brand font-semibold text-lg mb-4">
                {formatSalary(job.salary_min, job.salary_max, job.salary_currency)}
              </p>
            )}

            <div className="prose prose-invert max-w-none">
              <h3 className="text-sm font-semibold text-white mb-2">Job Description</h3>
              <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{job.description}</div>
            </div>
          </div>

          {/* SN Modules */}
          {job.modules?.length > 0 && (
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-3">Required ServiceNow Modules</h3>
              <div className="flex flex-wrap gap-2">
                {job.modules.map((m) => <ModuleTag key={m} module={m} />)}
              </div>
            </div>
          )}

          {/* Required certifications */}
          {job.certifications_required?.length > 0 && (
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-3">Required Certifications</h3>
              <div className="flex flex-wrap gap-2">
                {job.certifications_required.map((c) => (
                  <span key={c} className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="mt-6 lg:mt-0 space-y-4">
          {/* Apply card */}
          <div className="card">
            {user?.role === 'candidate' ? (
              applied ? (
                <div className="text-center py-2">
                  <div className="text-green-400 text-2xl mb-2">✓</div>
                  <p className="text-white font-medium">Application submitted!</p>
                  <Link to="/candidate/applications" className="text-brand text-sm mt-2 inline-block">
                    View my applications →
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => setShowApply(true)}
                  className="btn-primary w-full py-3 text-base"
                >
                  Apply Now
                </button>
              )
            ) : user?.role === 'employer' ? (
              <p className="text-sm text-slate-400 text-center">You are viewing as an employer</p>
            ) : (
              <div className="text-center">
                <p className="text-sm text-slate-400 mb-3">Sign in to apply for this role</p>
                <Link to="/login" className="btn-primary w-full py-2.5 block text-center">Sign in to apply</Link>
              </div>
            )}
          </div>

          {/* Job details */}
          <div className="card space-y-3 text-sm">
            <h3 className="font-semibold text-white">Job Details</h3>
            <div className="flex justify-between">
              <span className="text-slate-400">Posted</span>
              <span className="text-slate-200">{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Type</span>
              <span className="text-slate-200 capitalize">{job.job_type.replace('-', ' ')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Location</span>
              <span className="text-slate-200">{job.location}</span>
            </div>
            {job.is_remote && (
              <div className="flex justify-between">
                <span className="text-slate-400">Remote</span>
                <span className="text-teal-400">Yes</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-400">Level</span>
              <span className="text-slate-200 capitalize">{job.experience_level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Applications</span>
              <span className="text-slate-200">{job.application_count}</span>
            </div>
            {(job.salary_min || job.salary_max) && (
              <div className="flex justify-between">
                <span className="text-slate-400">Salary</span>
                <span className="text-brand font-medium">{formatSalary(job.salary_min, job.salary_max, job.salary_currency)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {showApply && (
        <ApplyModal job={job} onClose={() => setShowApply(false)} onApplied={() => setApplied(true)} />
      )}
    </div>
  );
}
