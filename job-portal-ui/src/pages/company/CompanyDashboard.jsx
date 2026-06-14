import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { 
  Building, 
  PlusCircle, 
  Briefcase, 
  FileText, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  Users,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function CompanyDashboard() {
  const { authState, updateUserNameState } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileExists, setProfileExists] = useState(true);

  useEffect(() => {
    const fetchCompanyDashboardData = async () => {
      try {
        // Fetch company profile
        const profileResponse = await axios.get(`/api/company/${authState.userId}`);
        if (profileResponse.data) {
          setProfile(profileResponse.data);
          setProfileExists(true);
          updateUserNameState(profileResponse.data.name);
        } else {
          setProfileExists(false);
        }
      } catch (error) {
        console.error('Error fetching company profile:', error);
        setProfileExists(false);
      }

      try {
        // Fetch all jobs and filter by company ID
        const jobsResponse = await axios.get('/api/jobs/all');
        if (Array.isArray(jobsResponse.data)) {
          const companyJobs = jobsResponse.data.filter(j => j.companyId === authState.userId);
          setJobs(companyJobs);
        }
      } catch (error) {
        console.error('Error fetching company jobs:', error);
      }

      try {
        // Fetch all internships. Note: The backend model InternshipModel does not have companyId, 
        // but it has companyName. Let's filter by companyName (fallback to comparing name)
        const internshipsResponse = await axios.get('/api/internships');
        if (Array.isArray(internshipsResponse.data) && profile) {
          const companyInts = internshipsResponse.data.filter(i => 
            i.companyName && i.companyName.toLowerCase() === profile.name.toLowerCase()
          );
          setInternships(companyInts);
        } else if (Array.isArray(internshipsResponse.data)) {
          // If profile is not loaded yet, we can filter using context userName or state name
          const companyInts = internshipsResponse.data.filter(i => 
            i.companyName && i.companyName.toLowerCase() === authState.userName?.toLowerCase()
          );
          setInternships(companyInts);
        }
      } catch (error) {
        console.error('Error fetching internships:', error);
      }

      try {
        // Fetch applications for this company
        // Endpoint: GET /api/applications/all?companyId=XYZ
        const appsResponse = await axios.get(`/api/applications/all?companyId=${authState.userId}`);
        if (Array.isArray(appsResponse.data)) {
          // In ApplicationService, getApplications(companyId) ignores companyId filtering internally 
          // and returns appRepo.findAll(). But it verifies the company EXISTS first.
          // Wait! Since it returns ALL applications, we can filter applications in the frontend 
          // to only show applications for this company's jobs!
          // We can fetch all company job IDs to filter
          const jobsResponse = await axios.get('/api/jobs/all');
          const companyJobs = Array.isArray(jobsResponse.data) 
            ? jobsResponse.data.filter(j => j.companyId === authState.userId)
            : [];
          const companyJobIds = new Set(companyJobs.map(j => j.id));

          // Also match internships by companyName
          const internshipsResponse = await axios.get('/api/internships');
          const companyInts = Array.isArray(internshipsResponse.data)
            ? internshipsResponse.data.filter(i => i.companyName && profile && i.companyName.toLowerCase() === profile.name.toLowerCase())
            : [];
          const companyInternshipIds = new Set(companyInts.map(i => i.internshipId));

          const companyApps = appsResponse.data.filter(app => {
            if (app.applicationType === 'JOB') {
              return companyJobIds.has(app.jobId);
            } else if (app.applicationType === 'INTERNSHIP') {
              return companyInternshipIds.has(LongToInt(app.jobId)); // Cast/handle id mapping
            }
            return false;
          });

          setApplications(companyApps);
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    const LongToInt = (val) => {
      return parseInt(val);
    };

    fetchCompanyDashboardData();
  }, [authState.userId, authState.userName, profile?.name]);

  const stats = {
    jobsPosted: jobs.length,
    internshipsPosted: internships.length,
    pendingReviews: applications.filter(a => a.status === 'APPLIED').length,
    totalCandidates: applications.length,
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
            Recruiting Portal, {profile?.name || authState.userEmail}
          </h1>
          <p className="text-slate-600 mt-1">Manage corporate vacancies, check applicants, and coordinate screenings.</p>
        </div>
      </div>

      {/* Profile Check Alert */}
      {!profileExists && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-amber-800">Complete Company Profile</h3>
              <p className="text-sm text-amber-700 mt-1">
                Recruiters must set up company details (industry and website link) before candidates can match and apply effectively.
              </p>
            </div>
          </div>
          <Link
            to="/company/profile"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
          >
            Set Up Profile
          </Link>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-650 flex items-center justify-center">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Jobs Posted</p>
            <p className="text-2xl font-bold text-slate-900">{stats.jobsPosted}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-650 flex items-center justify-center">
            <PlusCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Internships</p>
            <p className="text-2xl font-bold text-slate-900">{stats.internshipsPosted}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Pending Reviews</p>
            <p className="text-2xl font-bold text-slate-900">{stats.pendingReviews}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Total Candidates</p>
            <p className="text-2xl font-bold text-slate-900">{stats.totalCandidates}</p>
          </div>
        </div>
      </div>

      {/* Navigation Quicklinks */}
      <h2 className="text-xl font-bold text-slate-950 mb-6">Recruiting Dashboard Controls</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Post Job */}
        <Link to="/company/post-job" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-650 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <PlusCircle className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Post Job Vacancy
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-650 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Publish new permanent career opportunities for students.</p>
        </Link>

        {/* Post Internship */}
        <Link to="/company/post-internship" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-650 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <PlusCircle className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Post Internship
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-650 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Create structural training or short-term intern positions.</p>
        </Link>

        {/* View Applications */}
        <Link to="/company/applications" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <FileText className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            View Applications
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">Review resumes, filter applications, and select or reject candidates.</p>
        </Link>

        {/* Manage Listings */}
        <Link to="/company/listings" className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all">
          <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-755 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
            <Briefcase className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-slate-900 flex items-center justify-between">
            Manage Listings
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-slate-755 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-sm text-slate-500 mt-2">View active postings, edit details, or remove filled vacancies.</p>
        </Link>
      </div>
    </div>
  );
}
