import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import api from '../../utils/api';
import StatusBadge from '../../components/StatusBadge';
import ModuleTag from '../../components/ModuleTag';
import { APPLICATION_STATUSES } from '../../utils/constants';
import toast from 'react-hot-toast';

const PIPELINE_STAGES = ['applied', 'viewed', 'shortlisted', 'interview', 'offer', 'rejected'];

function ApplicantCard({ app, onStatusChange }) {
  const [expanded, setExpanded] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [notes, setNotes] = useState(app.employer_notes || '');
  const [editingNotes, setEditingNotes] = useState(false);

  const moveStage = async (newStatus) => {
    setUpdating(true);
    try {
      await onStatusChange(app.id, newStatus, notes);
    } finally {
      setUpdating(false);
    }
  };

  const saveNotes = async () => {
    setUpdating(true);
    try {
      await onStatusChange(app.id, app.status, notes);
      setEditingNotes(false);
      toast.success('Notes saved');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="card hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-sm font-semibold text-brand shrink-0">
            {app.candidate_name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-white">{app.candidate_name}</span>
              <StatusBadge status={app.status} />
            </div>
            {app.headline && <p className="text-sm text-slate-400 mt-0.5">{app.headline}</p>}
            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
              {app.candidate_location && <span>📍 {app.candidate_location}</span>}
              {app.years_of_experience && <span>⏱ {app.years_of_experience}y exp</span>}
              {app.availability && <span>🟢 {app.availability}</span>}
              <span>Applied {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}</span>
            </div>
            {app.modules_experienced?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {app.modules_experienced.slice(0, 4).map((m) => <ModuleTag key={m} module={m} />)}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          {app.cv_url || app.profile_cv_url ? (
            <a
              href={app.cv_url || app.profile_cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand hover:text-brand-light transition-colors"
            >
              View CV ↗
            </a>
          ) : null}
          {app.linkedin_url && (
            <a href={app.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300">
              LinkedIn ↗
            </a>
          )}
          <button
            onClick={() => setExpanded((e) => !e)}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            {expanded ? 'Less ↑' : 'More ↓'}
          </button>
        </div>
      </div>

      {/* Pipeline actions */}
      <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
        {PIPELINE_STAGES.filter(s => s !== 'applied').map((stage) => (
          <button
            key={stage}
            onClick={() => moveStage(stage)}
            disabled={updating || app.status === stage}
            className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors capitalize ${
              app.status === stage
                ? 'bg-brand/20 border-brand text-brand font-medium'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white disabled:opacity-40'
            }`}
          >
            {stage === 'interview' ? 'Interview' : stage.charAt(0).toUpperCase() + stage.slice(1)}
          </button>
        ))}
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-800 space-y-4">
          {/* Contact */}
          <div>
            <p className="text-xs text-slate-500 font-medium mb-1">CONTACT</p>
            <p className="text-sm text-slate-300">{app.candidate_email}</p>
          </div>

          {/* Certifications */}
          {app.certifications?.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 font-medium mb-2">CERTIFICATIONS</p>
              <div className="flex flex-wrap gap-1.5">
                {app.certifications.map((c) => (
                  <span key={c} className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">{c}</span>
                ))}
              </div>
            </div>
          )}

          {/* Cover letter */}
          {app.cover_letter && (
            <div>
              <p className="text-xs text-slate-500 font-medium mb-2">COVER LETTER</p>
              <div className="bg-slate-800 rounded-lg p-3 text-sm text-slate-300 whitespace-pre-wrap">
                {app.cover_letter}
              </div>
            </div>
          )}

          {/* Employer notes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-500 font-medium">INTERNAL NOTES</p>
              {!editingNotes && (
                <button onClick={() => setEditingNotes(true)} className="text-xs text-brand hover:text-brand-light">
                  {notes ? 'Edit' : '+ Add note'}
                </button>
              )}
            </div>
            {editingNotes ? (
              <div>
                <textarea
                  className="textarea text-sm min-h-[80px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add internal notes about this candidate..."
                />
                <div className="flex gap-2 mt-2">
                  <button onClick={() => setEditingNotes(false)} className="text-xs text-slate-400 hover:text-white">Cancel</button>
                  <button onClick={saveNotes} disabled={updating} className="btn-primary text-xs py-1 px-3">
                    {updating ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>
            ) : notes ? (
              <p className="text-sm text-slate-400 bg-slate-800 rounded-lg p-3">{notes}</p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Applicants() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get(`/applications/jobs/${jobId}`)
      .then((res) => {
        setApplications(res.data.applications || []);
        setJob(res.data.job);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleStatusChange = async (appId, status, employer_notes) => {
    try {
      const res = await api.put(`/applications/${appId}/status`, { status, employer_notes });
      setApplications((prev) => prev.map((a) => a.id === appId ? { ...a, ...res.data.application, employer_notes } : a));
      toast.success(`Moved to ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const stageCounts = PIPELINE_STAGES.reduce((acc, s) => {
    acc[s] = applications.filter((a) => a.status === s).length;
    return acc;
  }, {});

  const filtered = filter === 'all' ? applications : applications.filter((a) => a.status === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/employer/dashboard" className="text-slate-400 hover:text-white transition-colors">←</Link>
        <div>
          <h1 className="page-title">{job?.title || 'Applicants'}</h1>
          <p className="page-subtitle">
            {applications.length} total applicant{applications.length !== 1 ? 's' : ''}
            {job && ` · ${job.location}`}
          </p>
        </div>
        <Link to={`/jobs/${jobId}`} className="ml-auto text-sm text-brand hover:text-brand-light transition-colors">
          View listing ↗
        </Link>
      </div>

      {/* Pipeline overview */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6">
        {PIPELINE_STAGES.map((stage) => (
          <button
            key={stage}
            onClick={() => setFilter(stage === filter ? 'all' : stage)}
            className={`card py-3 text-center hover:border-slate-600 transition-colors ${filter === stage ? 'border-brand' : ''}`}
          >
            <div className={`text-xl font-bold ${APPLICATION_STATUSES[stage]?.color.split(' ')[1] || 'text-white'}`}>
              {stageCounts[stage] || 0}
            </div>
            <div className="text-xs text-slate-500 capitalize mt-0.5">{stage}</div>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400">
            {filter === 'all' ? 'No applications yet' : `No applicants in "${filter}" stage`}
          </p>
          {filter !== 'all' && (
            <button onClick={() => setFilter('all')} className="text-brand text-sm mt-2">Show all</button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <ApplicantCard key={app.id} app={app} onStatusChange={handleStatusChange} />
          ))}
        </div>
      )}
    </div>
  );
}
