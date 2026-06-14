import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Briefcase, 
  LogOut, 
  User, 
  ClipboardList, 
  PlusCircle, 
  Menu, 
  FileText, 
  Building,
  GraduationCap
} from 'lucide-react';

export default function Navbar() {
  const { authState, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand Name */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white hover:text-brand-300 transition-colors">
              <Briefcase className="h-6 w-6 text-brand-400" />
              <span>Career<span className="text-brand-400">Sphere</span></span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            {authState.token ? (
              <>
                {/* Student Links */}
                {authState.role === 'STUDENT' && (
                  <>
                    <Link to="/student/dashboard" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <GraduationCap className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link to="/student/jobs" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4" /> Browse Jobs
                    </Link>
                    <Link to="/student/internships" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <ClipboardList className="h-4 w-4" /> Internships
                    </Link>
                    <Link to="/student/applications" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <FileText className="h-4 w-4" /> Track Apps
                    </Link>
                    <Link to="/student/profile" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <User className="h-4 w-4" /> Profile
                    </Link>
                  </>
                )}

                {/* Company Links */}
                {authState.role === 'COMPANY' && (
                  <>
                    <Link to="/company/dashboard" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <Building className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link to="/company/post-job" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <PlusCircle className="h-4 w-4" /> Post Job
                    </Link>
                    <Link to="/company/post-internship" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <PlusCircle className="h-4 w-4" /> Post Internship
                    </Link>
                    <Link to="/company/listings" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4" /> Manage Listings
                    </Link>
                    <Link to="/company/applications" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <FileText className="h-4 w-4" /> View Apps
                    </Link>
                    <Link to="/company/profile" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 hover:bg-slate-800 transition-all flex items-center gap-1.5">
                      <Building className="h-4 w-4" /> Profile
                    </Link>
                  </>
                )}

                {/* Logged in common items */}
                <div className="h-6 w-[1px] bg-slate-800 mx-2"></div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono hidden lg:inline-block bg-slate-850 px-2 py-1 rounded">
                    {authState.userEmail}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="ml-2 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-400 transition-all">
                  Login
                </Link>
                <Link to="/signup" className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium shadow-sm transition-all">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
