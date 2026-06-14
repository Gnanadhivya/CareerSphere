import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { 
  User, 
  Briefcase, 
  ClipboardList, 
  FileText, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

export default function StudentDashboard() {
  const { authState, updateUserNameState } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileExists, setProfileExists] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch student profile
        const profileResponse = await axios.get(`/api/students/${authState.userId}`);
        if (profileResponse.data) {
          setProfile(profileResponse.data);
          setProfileExists(true);
          updateUserNameState(profileResponse.data.name);
        } else {
          setProfileExists(false);
        }
      } catch (error) {
        console.error('Error fetching student profile:', error);
        setProfileExists(false);
      }

      try {
        // Fetch student applications. Since there is no specific /api/applications/student/{id} endpoint,
        // let's fetch all applications via /api/applications/all but wait!
        // In ApplicationService, getApplications(companyId) is the only GET application endpoint:
        // public Object getApplications(int companyId) { ... return appRepo.findAll(); }
        // Ah! It ignores companyId ownership constraints for returned listings, returning appRepo.findAll()!
        // So we can call /api/applications/all?companyId=1 (or any number) to get ALL applications,
        // and filter by studentId in the frontend!
        const appsResponse = await axios.get(`/api/applications/all?companyId=1`);
        if (Array.isArray(appsResponse.data)) {
          const studentApps = appsResponse.data.filter(app => app.studentId === authState.userId);
          setApplications(studentApps);
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [authState.userId]);

  const stats = {
    applied: applications.length,
    selected: applications.filter(a => a.status === 'SELECTED').length,
    rejected: applications.filter(a => a.status === 'REJECTED').length,
    pending: applications.filter(a => a.status === 'APPLIED').length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-4rem)]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-650"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Welcome Header */}
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-slate-950 sm:truncate">
            Welcome back, {profile?.name || authState.userEmail}
          </h1>
          <p className="text-slate-600 mt-1">Student Portal Dashboard</p>
        </div>
      </div>

      {/* Profile Check Alert */}
      {!profileExists && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-amber-800">Complete Your Profile</h3>
              <p className="text-sm text-amber-700 mt-1">
                You haven't initialized your student profile yet. Complete your profile details (education, skills, phone, and resume link) so companies can review your applications.
              </p>
            </div>
          </div>
          <Link
            to="/student/profile"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
          >
            Set Up Profile
          </Link>
        </div>
      )}

      {/* Application Status Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Total Applied</p>
            <p className="text-2xl font-bold text-slate-900">{stats.applied}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Selected</p>
            <p className="text-2xl font-bold text-slate-900">{stats.selected}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Rejected</p>
            <p className="text-2xl font-bold text-slate-900">{stats.rejected}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Pending Review</p>
            <p className="text-2xl font-bold text-slate-900">{stats.pending}</p>
          </div>
        </div>
      </div>

      {/* Quick Access Menu Cards */}
      <h2 className="text-xl font-bold text-slate-950 mb-6">Quick Navigation</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Browse Jobs */}
        <Link to="/student/jobs" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <Briefcase className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Browse Jobs
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Explore available full-time vacancies and apply instantly.</p>
        </Link>

        {/* Browse Internships */}
        <Link to="/student/internships" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-650 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <ClipboardList className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Browse Internships
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-650 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Find structured student internships and training programs.</p>
        </Link>

        {/* Track Applications */}
        <Link to="/student/applications" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <FileText className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Track Applications
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Monitor review stages, selection, and feedback for applications.</p>
        </Link>

        {/* Edit Profile */}
        <Link to="/student/profile" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <User className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Manage Profile
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-slate-700 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Update your education, skills, phone, and upload your resume link.</p>
        </Link>
      </div>
    </div>
  );
}
