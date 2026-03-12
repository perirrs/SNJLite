import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDistanceToNow } from 'date-fns';
import ModuleTag from '../../components/ModuleTag';
import { formatSalary } from '../../utils/constants';
import toast from 'react-hot-toast';

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/jobs/employer/mine')
      .then((res) => setJobs(res.data.jobs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (jobId, status) => {
    try {
      const job = jobs.find((j) => j.id === jobId);
      await api.put(`/jobs/${jobId}`, { ...job, status });
      setJobs((prev) => prev.map((j) => j.id === jobId ? { ...j, status } : j));
      toast.success(`Job ${status === 'active' ? 'activated' : status}`);
    } catch {
      toast.error('Failed to update job status');
    }
  };

  const deleteJob = async (jobId) => {
    if (!confirm('Delete this job? All applications will also be removed.')) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      toast.success('Job deleted');
    } catch {
      toast.error('Failed to delete job');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="page-title">Manage Jobs</h1>
          <p className="page-subtitle">{jobs.length} total postings</p>
        </div>
        <Link to="/employer/post-job" className="btn-primary">+ Post a Job</Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      ) : jobs.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400 text-lg mb-4">No jobs posted yet</p>
          <Link to="/employer/post-job" className="btn-primary">Post your first job</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <Link to={`/jobs/${job.id}`} className="text-lg font-semibold text-white hover:text-brand transition-colors">
                      {job.title}
                    </Link>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${
                      job.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      job.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-slate-700 text-slate-400'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">
                    {job.location} · {job.job_type.replace('-', ' ')} · {job.experience_level}
                    {(job.salary_min || job.salary_max) && (
                      <span className="text-brand ml-2">{formatSalary(job.salary_min, job.salary_max, job.salary_currency)}</span>
                    )}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {job.modules?.slice(0, 4).map((m) => <ModuleTag key={m} module={m} />)}
                    {job.modules?.length > 4 && (
                      <span className="text-xs text-slate-500 self-center">+{job.modules.length - 4}</span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xl font-bold text-white">{job.application_count}</div>
                  <div className="text-xs text-slate-400">applicants</div>
                  {job.new_applications > 0 && (
                    <div className="text-xs text-orange-400 font-medium mt-0.5">{job.new_applications} new</div>
                  )}
                  <div className="text-xs text-slate-500 mt-1">
                    {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-800">
                <Link
                  to={`/employer/jobs/${job.id}/applicants`}
                  className="btn-primary text-sm py-1.5 px-4"
                >
                  View Applicants ({job.application_count})
                </Link>
                {job.status === 'active' ? (
                  <button
                    onClick={() => updateStatus(job.id, 'paused')}
                    className="btn-secondary text-sm py-1.5 px-3"
                  >
                    Pause
                  </button>
                ) : job.status === 'paused' ? (
                  <button
                    onClick={() => updateStatus(job.id, 'active')}
                    className="btn-secondary text-sm py-1.5 px-3 text-green-400"
                  >
                    Reactivate
                  </button>
                ) : null}
                <button
                  onClick={() => deleteJob(job.id)}
                  className="text-sm text-red-400 hover:text-red-300 transition-colors ml-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
