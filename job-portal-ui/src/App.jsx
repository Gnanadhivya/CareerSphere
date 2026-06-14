import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Student Portal Pages
import StudentDashboard from './pages/student/StudentDashboard';
import BrowseJobs from './pages/student/BrowseJobs';
import BrowseInternships from './pages/student/BrowseInternships';
import TrackApplications from './pages/student/TrackApplications';
import StudentProfile from './pages/student/StudentProfile';

// Company Portal Pages
import CompanyDashboard from './pages/company/CompanyDashboard';
import PostJob from './pages/company/PostJob';
import PostInternship from './pages/company/PostInternship';
import ManageListings from './pages/company/ManageListings';
import ViewApplications from './pages/company/ViewApplications';
import CompanyProfile from './pages/company/CompanyProfile';

// Protected Route Guard for Students
const StudentRoute = ({ children }) => {
  const { authState } = useContext(AuthContext);
  if (!authState.token) {
    return <Navigate to="/login" replace />;
  }
  if (authState.role !== 'STUDENT') {
    return <Navigate to="/" replace />;
  }
  return children;
};

// Protected Route Guard for Companies
const CompanyRoute = ({ children }) => {
  const { authState } = useContext(AuthContext);
  if (!authState.token) {
    return <Navigate to="/login" replace />;
  }
  if (authState.role !== 'COMPANY') {
    return <Navigate to="/" replace />;
  }
  return children;
};

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Student Protected Routes */}
          <Route path="/student/dashboard" element={<StudentRoute><StudentDashboard /></StudentRoute>} />
          <Route path="/student/jobs" element={<StudentRoute><BrowseJobs /></StudentRoute>} />
          <Route path="/student/internships" element={<StudentRoute><BrowseInternships /></StudentRoute>} />
          <Route path="/student/applications" element={<StudentRoute><TrackApplications /></StudentRoute>} />
          <Route path="/student/profile" element={<StudentRoute><StudentProfile /></StudentRoute>} />

          {/* Company Protected Routes */}
          <Route path="/company/dashboard" element={<CompanyRoute><CompanyDashboard /></CompanyRoute>} />
          <Route path="/company/post-job" element={<CompanyRoute><PostJob /></CompanyRoute>} />
          <Route path="/company/post-internship" element={<CompanyRoute><PostInternship /></CompanyRoute>} />
          <Route path="/company/listings" element={<CompanyRoute><ManageListings /></CompanyRoute>} />
          <Route path="/company/applications" element={<CompanyRoute><ViewApplications /></CompanyRoute>} />
          <Route path="/company/profile" element={<CompanyRoute><CompanyProfile /></CompanyRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
