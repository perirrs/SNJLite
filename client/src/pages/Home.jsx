import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import JobCard from '../components/JobCard';
import { SN_MODULES } from '../utils/constants';

const STATS = [
  { icon: '💼', value: 'Live', label: 'Job Listings' },
  { icon: '🏢', value: 'Verified', label: 'Employers' },
  { icon: '⚡', value: 'Fast', label: 'Application' },
  { icon: '🎯', label: 'SN-Specific', value: 'Focused' },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [stats, setStats] = useState({ jobs: 0 });

  useEffect(() => {
    api.get('/jobs?limit=6')
      .then((res) => {
        setFeaturedJobs(res.data.jobs || []);
        setStats({ jobs: res.data.pagination?.total || 0 });
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs${query ? `?search=${encodeURIComponent(query)}` : ''}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-slate-900 to-slate-950 pt-20 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand text-sm font-medium">⚡ Built for ServiceNow professionals</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            The home for
            <br />
            <span className="text-brand">ServiceNow talent</span>
          </h1>
          <p className="text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
            Post and find ServiceNow roles — ITSM, HRSD, CSM, App Engine and more. Simple, fast, focused.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="mt-8 flex gap-3 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search jobs, modules, roles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input flex-1 h-12 text-base"
            />
            <button type="submit" className="btn-primary h-12 px-6 text-base shrink-0">
              Search
            </button>
          </form>

          {/* Quick module filters */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {['ITSM', 'HRSD', 'CSM', 'App Engine', 'Now Assist', 'SecOps'].map((m) => (
              <Link
                key={m}
                to={`/jobs?module=${encodeURIComponent(m)}`}
                className="text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1 rounded-full transition-colors"
              >
                {m}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-slate-900 border-y border-slate-800 py-6">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{stats.jobs}+</div>
              <div className="text-sm text-slate-400">Active Jobs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">SN-Only</div>
              <div className="text-sm text-slate-400">Platform Focus</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">Free</div>
              <div className="text-sm text-slate-400">To Apply</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">Fast</div>
              <div className="text-sm text-slate-400">Hiring Process</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Latest Roles</h2>
            <p className="text-slate-400 text-sm mt-1">ServiceNow positions from verified employers</p>
          </div>
          <Link to="/jobs" className="text-brand hover:text-brand-light text-sm font-medium transition-colors">
            View all jobs →
          </Link>
        </div>

        {featuredJobs.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500">
            <p className="text-lg">No jobs yet. Be the first to post!</p>
            <Link to="/register" className="btn-primary inline-block mt-4">Post a Job</Link>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="bg-slate-900/50 border-t border-slate-800 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Simple by design</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-brand/20 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">🏢</div>
              <h3 className="font-semibold text-white mb-2">Employers post</h3>
              <p className="text-sm text-slate-400">Create a job listing in minutes. Describe the role, required SN modules, and experience level.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-brand/20 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">🔍</div>
              <h3 className="font-semibold text-white mb-2">Candidates apply</h3>
              <p className="text-sm text-slate-400">Browse and filter roles by module, location, type. Apply in seconds with your profile and CV.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-brand/20 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">✅</div>
              <h3 className="font-semibold text-white mb-2">Manage pipeline</h3>
              <p className="text-sm text-slate-400">Employers track applicants through the recruitment pipeline and move them to interview or offer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to get started?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary py-3 px-8 text-base">
              Find a Job
            </Link>
            <Link
              to="/register"
              onClick={() => localStorage.setItem('snjlite_register_role', 'employer')}
              className="btn-secondary py-3 px-8 text-base"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} SNJLite. Built for the ServiceNow ecosystem.</p>
      </footer>
    </div>
  );
}
