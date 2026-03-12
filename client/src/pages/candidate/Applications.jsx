import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDistanceToNow } from 'date-fns';
import StatusBadge from '../../components/StatusBadge';
import ModuleTag from '../../components/ModuleTag';
import { formatSalary, APPLICATION_STATUSES } from '../../utils/constants';
import toast from 'react-hot-toast';

export default function CandidateApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api.get('/applications/mine')
      .then((res) => setApplications(res.data.applications || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const withdraw = async (appId) => {
    if (!confirm('Withdraw this application?')) return;
    try {
      await api.put(`/applications/${appId}/withdraw`);
      setApplications((prev) => prev.map((a) => a.id === appId ? { ...a, status: 'withdrawn' } : a));
      toast.success('Application withdrawn');
    } catch {
      toast.error('Failed to withdraw');
    }
  };

  const filtered = filter === 'all' ? applications : applications.filter((a) => a.status === filter);
  const counts = applications.reduce((acc, a) => { acc[a.status] = (acc[a.status] || 0) + 1; return acc; }, {});

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1 className="page-title">My Applications</h1>
          <p className="page-subtitle">{applications.length} total application{applications.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
      </div>

      {/* Status filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
            filter === 'all' ? 'bg-brand/20 border-brand text-brand' : 'border-slate-700 text-slate-400 hover:border-slate-500'
          }`}
        >
          All ({applications.length})
        </button>
        {Object.entries(APPLICATION_STATUSES).map(([status, cfg]) => {
          if (!counts[status]) return null;
          return (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                filter === status ? `${cfg.color} border-current` : 'border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              {cfg.label} ({counts[status]})
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400 text-lg mb-4">
            {filter === 'all' ? 'No applications yet' : `No applications with status "${filter}"`}
          </p>
          <Link to="/jobs" className="btn-primary">Find jobs to apply</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <div key={app.id} className="card hover:border-slate-700 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center text-base font-bold text-brand shrink-0">
                  {(app.company_name || app.employer_name)?.[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/jobs/${app.job_id}`} className="font-semibold text-white hover:text-brand transition-colors">
                        {app.job_title}
                      </Link>
                      <p className="text-sm text-slate-400 mt-0.5">
                        {app.company_name || app.employer_name} · {app.location}
                        {!app.is_remote && ''}{app.is_remote && ' · Remote'}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <StatusBadge status={app.status} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-xs text-slate-500 capitalize">{app.job_type?.replace('-', ' ')}</span>
                    {app.experience_level && <span className="text-xs text-slate-500">· {app.experience_level}</span>}
                    {(app.salary_min || app.salary_max) && (
                      <span className="text-xs text-brand">· {formatSalary(app.salary_min, app.salary_max, app.salary_currency)}</span>
                    )}
                    {app.modules?.slice(0, 3).map((m) => <ModuleTag key={m} module={m} />)}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <p className="text-xs text-slate-500">
                      Applied {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setExpanded(expanded === app.id ? null : app.id)}
                        className="text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        {expanded === app.id ? 'Hide details' : 'Show details'}
                      </button>
                      {!['withdrawn', 'rejected', 'offer'].includes(app.status) && (
                        <button
                          onClick={() => withdraw(app.id)}
                          className="text-xs text-red-400 hover:text-red-300 transition-colors"
                        >
                          Withdraw
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded cover letter */}
                  {expanded === app.id && app.cover_letter && (
                    <div className="mt-3 pt-3 border-t border-slate-800">
                      <p className="text-xs text-slate-500 font-medium mb-2">YOUR COVER LETTER</p>
                      <p className="text-sm text-slate-300 whitespace-pre-wrap">{app.cover_letter}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
