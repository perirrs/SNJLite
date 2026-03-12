import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import { formatDistanceToNow } from 'date-fns';
import ModuleTag from '../../components/ModuleTag';
import { formatSalary } from '../../utils/constants';

export default function CandidateDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/applications/mine').catch(() => ({ data: { applications: [] } })),
      api.get('/profile').catch(() => ({ data: { profile: null } })),
    ]).then(([appRes, profileRes]) => {
      setApplications(appRes.data.applications || []);
      setProfile(profileRes.data.profile);
    }).finally(() => setLoading(false));
  }, []);

  const profileComplete = profile && [
    profile.headline, profile.cv_url, profile.skills?.length > 0, profile.location,
  ].filter(Boolean).length;

  const completionPct = Math.round((profileComplete / 4) * 100);

  const statuses = applications.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name}</h1>
        <p className="page-subtitle">Your job search dashboard</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-4">
          {/* Profile completion */}
          <div className="card">
            <h2 className="font-semibold text-white mb-4">Profile Strength</h2>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 bg-slate-800 rounded-full h-2">
                <div
                  className="bg-brand h-2 rounded-full transition-all"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span className="text-sm text-brand font-semibold">{completionPct}%</span>
            </div>
            {completionPct < 100 && (
              <p className="text-xs text-slate-400 mb-3">Complete your profile to stand out to employers</p>
            )}
            <Link to="/candidate/profile" className="btn-secondary text-sm py-2 w-full text-center block">
              {completionPct < 100 ? 'Complete Profile' : 'Edit Profile'}
            </Link>
          </div>

          {/* Application stats */}
          <div className="card">
            <h2 className="font-semibold text-white mb-4">Application Stats</h2>
            <div className="space-y-2">
              {[
                { label: 'Total Applied', value: applications.length, color: 'text-white' },
                { label: 'Under Review', value: (statuses.viewed || 0) + (statuses.shortlisted || 0), color: 'text-yellow-400' },
                { label: 'Interviews', value: statuses.interview || 0, color: 'text-orange-400' },
                { label: 'Offers', value: statuses.offer || 0, color: 'text-green-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className={`font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="card">
            <h2 className="font-semibold text-white mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link to="/jobs" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 transition-colors">
                🔍 Browse new jobs
              </Link>
              <Link to="/candidate/applications" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 transition-colors">
                📋 All my applications
              </Link>
              <Link to="/candidate/profile" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 transition-colors">
                ✏️ Update my profile
              </Link>
            </div>
          </div>
        </div>

        {/* Right column - recent applications */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-white text-lg">Recent Applications</h2>
              <Link to="/candidate/applications" className="text-sm text-brand hover:text-brand-light transition-colors">View all →</Link>
            </div>

            {loading ? (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-slate-400 mb-4">You haven't applied to any jobs yet</p>
                <Link to="/jobs" className="btn-primary">Browse jobs</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {applications.slice(0, 6).map((app) => (
                  <div key={app.id} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors">
                    <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center text-sm font-bold text-brand shrink-0">
                      {(app.company_name || app.employer_name)?.[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to={`/jobs/${app.job_id}`} className="font-medium text-white hover:text-brand transition-colors line-clamp-1">
                        {app.job_title}
                      </Link>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {app.company_name || app.employer_name} · {app.location}
                      </p>
                      <div className="flex gap-2 mt-1">
                        {app.modules?.slice(0, 2).map((m) => <ModuleTag key={m} module={m} />)}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <StatusBadge status={app.status} />
                      <p className="text-xs text-slate-500 mt-1">
                        {formatDistanceToNow(new Date(app.created_at), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
