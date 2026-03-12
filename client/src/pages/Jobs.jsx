import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import JobCard from '../components/JobCard';
import { SN_MODULES, EXPERIENCE_LEVELS, JOB_TYPES } from '../utils/constants';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    module: searchParams.get('module') || '',
    job_type: searchParams.get('job_type') || '',
    experience_level: searchParams.get('experience_level') || '',
    remote: searchParams.get('remote') || '',
    page: parseInt(searchParams.get('page') || '1'),
  });

  const fetchJobs = useCallback(async (f) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(f).forEach(([k, v]) => { if (v) params.set(k, v); });
      const res = await api.get(`/jobs?${params}`);
      setJobs(res.data.jobs);
      setPagination(res.data.pagination);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs(filters);
  }, [filters, fetchJobs]);

  const setFilter = (key, value) => {
    const next = { ...filters, [key]: value, page: 1 };
    setFilters(next);
    const sp = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => { if (v && v !== '1') sp.set(k, v); });
    setSearchParams(sp);
  };

  const clearFilters = () => {
    setFilters({ search: '', module: '', job_type: '', experience_level: '', remote: '', page: 1 });
    setSearchParams({});
  };

  const activeFilterCount = [filters.module, filters.job_type, filters.experience_level, filters.remote].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="page-header">
        <h1 className="page-title">ServiceNow Jobs</h1>
        <p className="page-subtitle">{pagination.total || 0} positions available</p>
      </div>

      {/* Search bar */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by title, description..."
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
          className="input flex-1"
        />
        {activeFilterCount > 0 && (
          <button onClick={clearFilters} className="btn-secondary text-sm shrink-0">
            Clear filters ({activeFilterCount})
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters sidebar */}
        <aside className="lg:w-64 shrink-0">
          <div className="card sticky top-20 space-y-5">
            <h2 className="font-semibold text-white text-sm">Filters</h2>

            <div>
              <label className="label text-xs">SN Module</label>
              <select className="select text-sm" value={filters.module} onChange={(e) => setFilter('module', e.target.value)}>
                <option value="">All modules</option>
                {SN_MODULES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div>
              <label className="label text-xs">Job Type</label>
              <select className="select text-sm" value={filters.job_type} onChange={(e) => setFilter('job_type', e.target.value)}>
                <option value="">All types</option>
                {JOB_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>

            <div>
              <label className="label text-xs">Experience Level</label>
              <select className="select text-sm" value={filters.experience_level} onChange={(e) => setFilter('experience_level', e.target.value)}>
                <option value="">All levels</option>
                {EXPERIENCE_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remote"
                type="checkbox"
                className="w-4 h-4 accent-teal-500"
                checked={filters.remote === 'true'}
                onChange={(e) => setFilter('remote', e.target.checked ? 'true' : '')}
              />
              <label htmlFor="remote" className="text-sm text-slate-300 cursor-pointer">Remote only</label>
            </div>
          </div>
        </aside>

        {/* Job listings */}
        <main className="flex-1 min-w-0">
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-slate-400 text-lg">No jobs found</p>
              <p className="text-slate-500 text-sm mt-2">Try adjusting your search or filters</p>
              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="btn-secondary mt-4 text-sm">Clear all filters</button>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {jobs.map((job) => <JobCard key={job.id} job={job} />)}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setFilters((f) => ({ ...f, page: p }))}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                        pagination.page === p
                          ? 'bg-brand text-white'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
