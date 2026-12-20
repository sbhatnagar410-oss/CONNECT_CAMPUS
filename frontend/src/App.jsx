
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import JobDetails from './pages/JobDetails';
import { Jobs, PostJob, MyJobs } from './pages/Jobs';
import Applications from './pages/Applications';
import Profile from './pages/Profile';
import { Users, AllJobs } from './pages/Admin';

function Guard({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading your workspace...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;

  return children;
}

function Home() {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <Landing />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth mode="register" />} />

      <Route element={<Guard><Layout /></Guard>}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/jobs" element={<Guard roles={['student']}><Jobs /></Guard>} />
        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/applications" element={<Guard roles={['student']}><Applications /></Guard>} />
        <Route path="/profile" element={<Guard roles={['student']}><Profile /></Guard>} />

        <Route path="/post-job" element={<Guard roles={['recruiter', 'admin']}><PostJob /></Guard>} />
        <Route path="/my-jobs" element={<Guard roles={['recruiter', 'admin']}><MyJobs /></Guard>} />

        <Route path="/users" element={<Guard roles={['admin']}><Users /></Guard>} />
        <Route path="/jobs-admin" element={<Guard roles={['admin']}><AllJobs /></Guard>} />
      </Route>

      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
