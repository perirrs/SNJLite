import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors ${
        isActive(to) ? 'text-brand' : 'text-slate-400 hover:text-white'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SN</span>
            </div>
            <span className="font-bold text-white text-lg">SNJLite</span>
          </Link>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-6">
            {navLink('/jobs', 'Browse Jobs')}
            {user?.role === 'employer' && navLink('/employer/dashboard', 'Dashboard')}
            {user?.role === 'candidate' && navLink('/candidate/dashboard', 'Dashboard')}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="hidden sm:block text-sm text-slate-400">
                  <span className="text-white font-medium">{user.name}</span>
                  <span className="ml-1.5 px-2 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 capitalize">
                    {user.role}
                  </span>
                </div>
                {user.role === 'employer' && (
                  <Link to="/employer/post-job" className="btn-primary text-sm py-1.5 px-3">
                    + Post a Job
                  </Link>
                )}
                {user.role === 'candidate' && (
                  <Link to="/candidate/profile" className="btn-secondary text-sm py-1.5 px-3">
                    Profile
                  </Link>
                )}
                <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-white transition-colors">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary text-sm py-1.5 px-4">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
