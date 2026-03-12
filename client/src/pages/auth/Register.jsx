import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'candidate', company_name: '',
  });
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.role === 'employer' && !form.company_name.trim()) {
      toast.error('Company name is required for employers');
      return;
    }
    setLoading(true);
    try {
      const user = await register(form);
      toast.success('Account created! Welcome to SNJLite.');
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">SN</span>
            </div>
            <span className="text-xl font-bold text-white">SNJLite</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="text-slate-400 mt-1">Join the ServiceNow jobs community</p>
        </div>

        <div className="card">
          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {['candidate', 'employer'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm({ ...form, role: r })}
                className={`rounded-lg p-3 border text-sm font-medium transition-all ${
                  form.role === r
                    ? 'bg-brand/20 border-brand text-brand'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {r === 'candidate' ? (
                  <div>
                    <div className="text-xl mb-1">👤</div>
                    <div>Job Seeker</div>
                    <div className="text-xs text-slate-500 font-normal mt-0.5">Find SN roles</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-xl mb-1">🏢</div>
                    <div>Employer / Recruiter</div>
                    <div className="text-xs text-slate-500 font-normal mt-0.5">Post & hire</div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Full name</label>
              <input type="text" className="input" placeholder="Jane Smith" value={form.name} onChange={set('name')} required />
            </div>

            {form.role === 'employer' && (
              <div>
                <label className="label">Company name</label>
                <input type="text" className="input" placeholder="Accenture" value={form.company_name} onChange={set('company_name')} required />
              </div>
            )}

            <div>
              <label className="label">Email address</label>
              <input type="email" className="input" placeholder="you@company.com" value={form.email} onChange={set('email')} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Min 8 characters" value={form.password} onChange={set('password')} required minLength={8} />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 mt-2">
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-400 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-brand hover:text-brand-light font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
