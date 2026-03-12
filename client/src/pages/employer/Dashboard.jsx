import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import ModuleTag from '../../components/ModuleTag';

function StatCard({ icon, value, label, color = 'text-brand' }) {
  return (
    <div className="card">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl">{icon}</div>
        <div>
          <div className={`text-2xl font-bold ${color}`}>{value}</div>
          <div className="text-sm text-slate-400">{label}</div>
        </div>
      </div>
    </div>
  );
}

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/jobs/employer/mine')
      .then((res) => setJobs(res.data.jobs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalApplicants = jobs.reduce((sum, j) => sum + parseInt(j.application_count || 0), 0);
  const newApplicants = jobs.reduce((sum, j) => sum + parseInt(j.new_applications || 0), 0);
  const activeJobs = jobs.filter((j) => j.status === 'active').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1 className="page-title">Welcome, {user?.name}</h1>
          <p className="page-subtitle">{user?.company_name} · Employer Dashboard</p>
        </div>
        <Link to="/employer/post-job" className="btn-primary">+ Post a Job</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="💼" value={activeJobs} label="Active Jobs" />
        <StatCard icon="👥" value={totalApplicants} label="Total Applicants" />
        <StatCard icon="🆕" value={newApplicants} label="New Applications" color="text-orange-400" />
        <StatCard icon="📋" value={jobs.length} label="All Postings" />
      </div>

      {/* Jobs list */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-white text-lg">Your Job Postings</h2>
          <Link to="/employer/manage-jobs" className="text-sm text-brand hover:text-brand-light transition-colors">
            Manage all →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">You haven't posted any jobs yet</p>
            <Link to="/employer/post-job" className="btn-primary">Post your first job</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.slice(0, 5).map((job) => (
              <div key={job.id} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link to={`/jobs/${job.id}`} className="font-medium text-white hover:text-brand transition-colors">
                      {job.title}
                    </Link>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      job.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      job.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-slate-700 text-slate-400'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                    <span>{job.location}</span>
                    <span>{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</span>
                    {job.modules?.slice(0, 2).map((m) => <ModuleTag key={m} module={m} />)}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-white">{job.application_count}</div>
                  <div className="text-xs text-slate-400">applicants</div>
                </div>
                <Link
                  to={`/employer/jobs/${job.id}/applicants`}
                  className="btn-secondary text-xs py-1.5 px-3 shrink-0"
                >
                  View applicants
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
