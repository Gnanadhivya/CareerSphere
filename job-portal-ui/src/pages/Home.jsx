import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ArrowRight, Briefcase, GraduationCap, Users, Shield, TrendingUp, CheckCircle } from 'lucide-react';

export default function Home() {
  const { authState } = useContext(AuthContext);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.15),rgba(255,255,255,0))]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-300 border border-brand-500/20 mb-6">
              🚀 Empowering Careers & Opportunities
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-8">
              Connect. Apply. <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">Succeed.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10">
              The unified portal connecting ambitious students with industry-leading companies for jobs, internships, and transparent application tracking.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              {authState.token ? (
                <Link
                  to={authState.role === 'STUDENT' ? "/student/dashboard" : "/company/dashboard"}
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-sm text-white bg-brand-600 hover:bg-brand-700 focus:outline-none transition-all gap-2"
                >
                  Go to Dashboard <ArrowRight className="h-5 w-5" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-sm text-white bg-brand-600 hover:bg-brand-700 focus:outline-none transition-all gap-2"
                  >
                    Get Started <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center px-6 py-3 border border-slate-700 text-base font-semibold rounded-lg text-slate-300 hover:bg-slate-800 transition-all hover:text-white"
                  >
                    Log In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Role Card Sections */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Student Panel card */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-10 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 group">
            <div>
              <div className="h-12 w-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-950 mb-4">For Students & Applicants</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Build your professional identity, showcase your academic profile, browse open job opportunities or structured internship roles, and track every single status change in real time.
              </p>
              <ul className="space-y-3 mb-8">
                {['Single-click job & internship application', 'Upload and manage your digital resume', 'Track applications from "Applied" to "Selected"'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={authState.token ? "/student/dashboard" : "/login"}
              className="inline-flex items-center text-brand-600 font-semibold group-hover:gap-2 transition-all"
            >
              Explore Student Features <ArrowRight className="ml-1 h-5 w-5" />
            </Link>
          </div>

          {/* Company Panel Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-10 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 group">
            <div>
              <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-950 mb-4">For Companies & Recruiters</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Connect with fresh university talents and experienced candidates. Publish vacancies, specify roles and qualifications, review digital resume profiles, and manage candidate workflows.
              </p>
              <ul className="space-y-3 mb-8">
                {['Post detailed job roles & stipended internships', 'Directly manage applicant statuses', 'Intuitive dashboard listing metrics'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={authState.token ? "/company/dashboard" : "/login"}
              className="inline-flex items-center text-indigo-600 font-semibold group-hover:gap-2 transition-all"
            >
              Explore Recruiter Tools <ArrowRight className="ml-1 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-950">Why Choose CareerSphere?</h2>
            <p className="text-slate-600 mt-4">Designed to simplify career searches and recruitment workflows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Secure & Transparent</h3>
              <p className="text-sm text-slate-600">All student profiles, applications, and decisions are stored safely with roles and owner authentication.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Simplified Management</h3>
              <p className="text-sm text-slate-600">Companies have dedicated panels to view candidates' credentials, resume files, and make hiring decisions.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Track in Real Time</h3>
              <p className="text-sm text-slate-600">No more guessing your application status. Instantly see whether you are applied, selected, or rejected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} CareerSphere Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
