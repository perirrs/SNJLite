import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { SN_MODULES, SN_CERTIFICATIONS } from '../../utils/constants';
import MultiSelect from '../../components/MultiSelect';
import toast from 'react-hot-toast';

const AVAILABILITY_OPTIONS = [
  'Immediately available', '2 weeks notice', '1 month notice', '3 months notice', 'Passively looking',
];

export default function CandidateProfile() {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    name: '', headline: '', summary: '', phone: '', location: '',
    linkedin_url: '', cv_url: '', skills: [], certifications: [],
    modules_experienced: [], years_of_experience: '', availability: '',
  });

  useEffect(() => {
    Promise.all([
      api.get('/profile'),
    ]).then(([profileRes]) => {
      const p = profileRes.data.profile;
      if (p) {
        setForm({
          name: p.name || '',
          headline: p.headline || '',
          summary: p.summary || '',
          phone: p.phone || '',
          location: p.location || '',
          linkedin_url: p.linkedin_url || '',
          cv_url: p.cv_url || '',
          skills: p.skills || [],
          certifications: p.certifications || [],
          modules_experienced: p.modules_experienced || [],
          years_of_experience: p.years_of_experience || '',
          availability: p.availability || '',
        });
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/profile', {
        ...form,
        years_of_experience: form.years_of_experience ? parseInt(form.years_of_experience) : null,
      });
      updateUser({ name: form.name });
      toast.success('Profile saved!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('cv', file);
      const res = await api.post('/upload/cv', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setForm((f) => ({ ...f, cv_url: res.data.url }));
      toast.success('CV uploaded!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Upload failed. Please use a URL instead.');
    } finally {
      setUploading(false);
    }
  };

  const addSkill = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.target.value.trim();
      if (val && !form.skills.includes(val)) {
        setForm({ ...form, skills: [...form.skills, val] });
        e.target.value = '';
      }
    }
  };

  const removeSkill = (skill) => setForm({ ...form, skills: form.skills.filter((s) => s !== skill) });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/candidate/dashboard" className="text-slate-400 hover:text-white transition-colors">←</Link>
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Complete your profile to stand out to employers</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal Info */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Personal Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name</label>
              <input type="text" className="input" value={form.name} onChange={set('name')} placeholder="Jane Smith" />
            </div>
            <div>
              <label className="label">Phone</label>
              <input type="tel" className="input" value={form.phone} onChange={set('phone')} placeholder="+44 7700 000000" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input type="text" className="input" value={form.location} onChange={set('location')} placeholder="London, UK" />
            </div>
            <div>
              <label className="label">Availability</label>
              <select className="select" value={form.availability} onChange={set('availability')}>
                <option value="">Select availability</option>
                {AVAILABILITY_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Professional Headline</label>
            <input
              type="text"
              className="input"
              value={form.headline}
              onChange={set('headline')}
              placeholder="e.g. Senior ServiceNow ITSM Developer · CSA Certified · 7 years experience"
            />
          </div>
          <div>
            <label className="label">Professional Summary</label>
            <textarea
              className="textarea"
              value={form.summary}
              onChange={set('summary')}
              placeholder="Brief overview of your ServiceNow experience, specialisms, and career goals..."
              rows={4}
            />
          </div>
        </div>

        {/* Links */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Links & CV</h2>
          <div>
            <label className="label">LinkedIn URL</label>
            <input type="url" className="input" value={form.linkedin_url} onChange={set('linkedin_url')} placeholder="https://linkedin.com/in/yourprofile" />
          </div>
          <div>
            <label className="label">CV / Resume URL</label>
            <input type="url" className="input" value={form.cv_url} onChange={set('cv_url')} placeholder="https://drive.google.com/file/..." />
            <p className="text-xs text-slate-500 mt-1">
              Paste a public link to your CV (Google Drive, Dropbox, personal site).
            </p>
          </div>
          <div className="border-t border-slate-800 pt-4">
            <label className="label">Or upload CV directly</label>
            <div className="flex items-center gap-3">
              <label className="btn-secondary text-sm cursor-pointer">
                {uploading ? 'Uploading...' : '📎 Upload PDF/DOCX'}
                <input type="file" accept=".pdf,.doc,.docx" onChange={handleCvUpload} className="hidden" disabled={uploading} />
              </label>
              {form.cv_url && (
                <a href={form.cv_url} target="_blank" rel="noopener noreferrer" className="text-xs text-brand hover:text-brand-light">
                  View current CV ↗
                </a>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">Max 5MB. Requires Azure Blob Storage to be configured.</p>
          </div>
        </div>

        {/* ServiceNow Experience */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">ServiceNow Experience</h2>
          <div>
            <label className="label">Years of ServiceNow Experience</label>
            <input
              type="number"
              className="input"
              value={form.years_of_experience}
              onChange={set('years_of_experience')}
              placeholder="e.g. 5"
              min="0"
              max="30"
            />
          </div>
          <div>
            <label className="label">SN Modules Worked On</label>
            <MultiSelect
              options={SN_MODULES}
              value={form.modules_experienced}
              onChange={(v) => setForm({ ...form, modules_experienced: v })}
              placeholder="Select modules..."
            />
          </div>
          <div>
            <label className="label">ServiceNow Certifications</label>
            <MultiSelect
              options={SN_CERTIFICATIONS}
              value={form.certifications}
              onChange={(v) => setForm({ ...form, certifications: v })}
              placeholder="Select certifications..."
            />
          </div>
        </div>

        {/* Skills */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-white border-b border-slate-800 pb-3">Skills</h2>
          <div>
            <label className="label">Add Skills <span className="text-slate-500 font-normal">(press Enter to add)</span></label>
            <input
              type="text"
              className="input"
              placeholder="e.g. GlideRecord, Flow Designer, REST API..."
              onKeyDown={addSkill}
            />
          </div>
          {form.skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {form.skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-1 text-sm bg-slate-800 text-slate-200 px-3 py-1 rounded-full border border-slate-700">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="text-slate-500 hover:text-red-400 transition-colors ml-1">×</button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Link to="/candidate/dashboard" className="btn-secondary flex-1 text-center">Cancel</Link>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
