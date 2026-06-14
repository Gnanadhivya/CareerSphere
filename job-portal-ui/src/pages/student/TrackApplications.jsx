import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { ClipboardList, ExternalLink, Calendar, CheckCircle, XCircle, Clock, MapPin, Search } from 'lucide-react';

export default function TrackApplications() {
  const { authState } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchApplicationsAndDetails = async () => {
      try {
        // Fetch all jobs, internships, and applications in parallel
        const [appsRes, jobsRes, internshipsRes] = await Promise.all([
          axios.get('/api/applications/all?companyId=1'),
          axios.get('/api/jobs/all'),
          axios.get('/api/internships')
        ]);

        const allApps = Array.isArray(appsRes.data) ? appsRes.data : [];
        const allJobs = Array.isArray(jobsRes.data) ? jobsRes.data : [];
        const allInternships = Array.isArray(internshipsRes.data) ? internshipsRes.data : [];

        // Build lookup maps
        const jobsMap = new Map(allJobs.map(j => [j.id, j]));
        const internshipsMap = new Map(allInternships.map(i => [i.internshipId, i]));

        // Filter and enrich applications for this student
        const studentApps = allApps
          .filter(app => app.studentId === authState.userId)
          .map(app => {
            let details = null;
            if (app.applicationType === 'JOB') {
              details = jobsMap.get(app.jobId);
            } else if (app.applicationType === 'INTERNSHIP') {
              details = internshipsMap.get(app.jobId);
            }

            return {
              ...app,
              title: details?.title || 'Unknown Title',
              companyName: details?.companyName || 'Unknown Company',
              location: details?.location || 'Not Specified',
            };
          });

        setApplications(studentApps);
      } catch (error) {
        console.error('Error fetching applications tracking info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicationsAndDetails();
  }, [authState.userId]);

  const filteredApps = applications.filter(app => 
    app.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'SELECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="h-3.5 w-3.5" /> Selected
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="h-3.5 w-3.5" /> Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="h-3.5 w-3.5 animate-pulse" /> Applied / Pending
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-950">Application Tracking</h1>
        <p className="text-slate-600 mt-1">Review the status and timeline of your submitted applications</p>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Search applied jobs/internships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-650"></div>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
          <ClipboardList className="mx-auto h-12 w-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-900">No applications found</h3>
          <p className="text-slate-500 mt-1">Submit your profile to jobs or internships to begin tracking them here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Role & Company</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Applied Date</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Submitted Resume</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {filteredApps.map((app) => (
                  <tr key={app.applicationId} className="hover:bg-slate-50/65 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{app.title}</span>
                        <span className="text-xs text-brand-650 mt-0.5">{app.companyName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${app.applicationType === 'JOB' ? 'bg-indigo-50 text-indigo-700' : 'bg-brand-50 text-brand-700'}`}>
                        {app.applicationType}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        {app.applied ? new Date(app.applied).toLocaleDateString() : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {app.message ? (
                        <a
                          href={`/${app.message}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-brand-600 hover:text-brand-700 font-semibold transition-colors"
                        >
                          View Document <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">None uploaded</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
