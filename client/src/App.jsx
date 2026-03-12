import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import EmployerDashboard from './pages/employer/Dashboard';
import PostJob from './pages/employer/PostJob';
import ManageJobs from './pages/employer/ManageJobs';
import Applicants from './pages/employer/Applicants';
import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateApplications from './pages/candidate/Applications';
import CandidateProfile from './pages/candidate/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid #334155',
            },
          }}
        />
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Employer routes */}
          <Route path="/employer/dashboard" element={
            <ProtectedRoute role="employer"><EmployerDashboard /></ProtectedRoute>
          } />
          <Route path="/employer/post-job" element={
            <ProtectedRoute role="employer"><PostJob /></ProtectedRoute>
          } />
          <Route path="/employer/manage-jobs" element={
            <ProtectedRoute role="employer"><ManageJobs /></ProtectedRoute>
          } />
          <Route path="/employer/jobs/:jobId/applicants" element={
            <ProtectedRoute role="employer"><Applicants /></ProtectedRoute>
          } />

          {/* Candidate routes */}
          <Route path="/candidate/dashboard" element={
            <ProtectedRoute role="candidate"><CandidateDashboard /></ProtectedRoute>
          } />
          <Route path="/candidate/applications" element={
            <ProtectedRoute role="candidate"><CandidateApplications /></ProtectedRoute>
          } />
          <Route path="/candidate/profile" element={
            <ProtectedRoute role="candidate"><CandidateProfile /></ProtectedRoute>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
