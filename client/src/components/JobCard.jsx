import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import ModuleTag from './ModuleTag';
import { formatSalary, JOB_TYPE_COLORS } from '../utils/constants';

export default function JobCard({ job, showActions, onEdit, onDelete }) {
  const typeColor = JOB_TYPE_COLORS[job.job_type] || 'bg-slate-500/20 text-slate-300';
  const timeAgo = formatDistanceToNow(new Date(job.created_at), { addSuffix: true });

  return (
    <div className="card hover:border-slate-700 transition-colors group">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColor}`}>
              {job.job_type.replace('-', ' ')}
            </span>
            {job.is_remote && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300">
                Remote
              </span>
            )}
          </div>
          <Link
            to={`/jobs/${job.id}`}
            className="text-lg font-semibold text-white hover:text-brand transition-colors line-clamp-1"
          >
            {job.title}
          </Link>
          <p className="text-sm text-slate-400 mt-0.5">
            {job.company_name || job.employer_name} · {job.location}
          </p>
        </div>
        <div className="text-right shrink-0">
          {(job.salary_min || job.salary_max) && (
            <p className="text-sm font-semibold text-brand">
              {formatSalary(job.salary_min, job.salary_max, job.salary_currency)}
            </p>
          )}
          <p className="text-xs text-slate-500 mt-0.5">{timeAgo}</p>
        </div>
      </div>

      {/* Description excerpt */}
      <p className="text-sm text-slate-400 mt-3 line-clamp-2">{job.description}</p>

      {/* Modules */}
      {job.modules?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {job.modules.slice(0, 5).map((m) => <ModuleTag key={m} module={m} />)}
          {job.modules.length > 5 && (
            <span className="text-xs text-slate-500 self-center">+{job.modules.length - 5} more</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="capitalize">{job.experience_level?.replace('-', ' ')}</span>
          {job.application_count !== undefined && (
            <span>{job.application_count} applicant{job.application_count !== 1 ? 's' : ''}</span>
          )}
          {job.status && job.status !== 'active' && (
            <span className={`px-2 py-0.5 rounded-full capitalize ${
              job.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-700 text-slate-400'
            }`}>
              {job.status}
            </span>
          )}
        </div>
        {showActions ? (
          <div className="flex gap-2">
            <button onClick={() => onEdit?.(job)} className="text-xs text-slate-400 hover:text-white transition-colors">
              Edit
            </button>
            <button onClick={() => onDelete?.(job)} className="text-xs text-red-400 hover:text-red-300 transition-colors">
              Delete
            </button>
          </div>
        ) : (
          <Link to={`/jobs/${job.id}`} className="text-xs text-brand hover:text-brand-light transition-colors font-medium">
            View details →
          </Link>
        )}
      </div>
    </div>
  );
}
