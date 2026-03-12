import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../utils/api';
import { SN_MODULES, SN_CERTIFICATIONS, EXPERIENCE_LEVELS, JOB_TYPES } from '../../utils/constants';
import MultiSelect from '../../components/MultiSelect';
import toast from 'react-hot-toast';

export default function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    job_type: 'full-time',
    location: '',
    is_remote: false,
    salary_min: '',
    salary_max: '',
    salary_currency: 'GBP',
    experience_level: 'mid',
    modules: [],
    certifications_required: [],
  });

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.modules.length === 0) {
      toast.error('Please select at least one ServiceNow module');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        salary_min: form.salary_min ? parseInt(form.salary_min) : null,
        salary_max: form.salary_max ? parseInt(form.salary_max) : null,
      };
      const res = await api.post('/jobs', payload);
      toast.success('Job posted successfully!');
      navigate(`/employer/jobs/${res.data.job.id}/applicants`);
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.error || 'Failed to post job';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/employer/dashboard" className="text-slate-400 hover:text-white transition-colors">←</Link>
        <div>
          <h1 className="page-title">Post a Job</h1>
          <p className="page-subtitle">Fill in the details to attract the right ServiceNow talent</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Role Details</h2>

          <div>
            <label className="label">Job Title *</label>
            <input type="text" className="input" placeholder="e.g. Senior ServiceNow ITSM Developer" value={form.title} onChange={set('title')} required />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Job Type *</label>
              <select className="select" value={form.job_type} onChange={set('job_type')}>
                {JOB_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Experience Level *</label>
              <select className="select" value={form.experience_level} onChange={set('experience_level')}>
                {EXPERIENCE_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Location *</label>
              <input type="text" className="input" placeholder="e.g. London, UK" value={form.location} onChange={set('location')} required />
            </div>
            <div className="flex items-end pb-2.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-teal-500" checked={form.is_remote} onChange={set('is_remote')} />
                <span className="text-sm text-slate-300">Remote / Hybrid available</span>
              </label>
            </div>
          </div>
        </div>

        {/* Salary */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Compensation</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">Currency</label>
              <select className="select" value={form.salary_currency} onChange={set('salary_currency')}>
                <option value="GBP">GBP (£)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <label className="label">Min Salary / Rate</label>
              <input type="number" className="input" placeholder="e.g. 70000" value={form.salary_min} onChange={set('salary_min')} min="0" />
            </div>
            <div>
              <label className="label">Max Salary / Rate</label>
              <input type="number" className="input" placeholder="e.g. 90000" value={form.salary_max} onChange={set('salary_max')} min="0" />
            </div>
          </div>
          <p className="text-xs text-slate-500">Leave blank to show as "Negotiable". For contract roles, enter daily/hourly rate.</p>
        </div>

        {/* SN Modules */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">ServiceNow Requirements</h2>

          <div>
            <label className="label">Required Modules * <span className="text-slate-500 font-normal">(select all that apply)</span></label>
            <MultiSelect
              options={SN_MODULES}
              value={form.modules}
              onChange={(v) => setForm({ ...form, modules: v })}
              placeholder="Select SN modules..."
            />
            {form.modules.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.modules.map((m) => (
                  <span key={m} className="text-xs bg-brand/20 text-brand px-2 py-0.5 rounded-full">
                    {m} ×
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="label">Required Certifications <span className="text-slate-500 font-normal">(optional)</span></label>
            <MultiSelect
              options={SN_CERTIFICATIONS}
              value={form.certifications_required}
              onChange={(v) => setForm({ ...form, certifications_required: v })}
              placeholder="Select certifications..."
            />
          </div>
        </div>

        {/* Description */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Job Description *</h2>
          <textarea
            className="textarea min-h-[200px]"
            placeholder="Describe the role, responsibilities, requirements, what the candidate will be working on, team structure, benefits..."
            value={form.description}
            onChange={set('description')}
            required
            minLength={50}
          />
          <p className="text-xs text-slate-500">Minimum 50 characters. Be specific about SN experience required.</p>
        </div>

        <div className="flex gap-3">
          <Link to="/employer/dashboard" className="btn-secondary flex-1 text-center">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-primary flex-1">
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  );
}
