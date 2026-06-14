import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { FileText, CheckCircle, XCircle, Clock, ExternalLink, GraduationCap, Sparkles, Phone, Mail, User, ShieldAlert } from 'lucide-react';

export default function ViewApplications() {
  const { authState } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyProfile, setCompanyProfile] = useState(null);
  
  // Track detailed student info mapped by studentId to save fetch requests
  const [studentDetailsMap, setStudentDetailsMap] = useState(new Map());

  const fetchApplicationsData = async () => {
    try {
      // 1. Fetch company profile
      const profileRes = await axios.get(`/api/company/${authState.userId}`);
      let companyName = authState.userName || '';
      if (profileRes.data) {
        setCompanyProfile(profileRes.data);
        companyName = profileRes.data.name;
      }

      // 2. Fetch jobs & internships to get IDs
      const [jobsRes, internshipsRes, appsRes] = await Promise.all([
        axios.get('/api/jobs/all'),
        axios.get('/api/internships'),
        axios.get(`/api/applications/all?companyId=${authState.userId}`)
      ]);

      const allJobs = Array.isArray(jobsRes.data) ? jobsRes.data : [];
      const allInternships = Array.isArray(internshipsRes.data) ? internshipsRes.data : [];
      const allApps = Array.isArray(appsRes.data) ? appsRes.data : [];

      // Build lookup structures
      const myJobs = allJobs.filter(j => j.companyId === authState.userId);
      const myInternships = allInternships.filter(i => 
        i.companyName && i.companyName.toLowerCase() === companyName.toLowerCase()
      );

      const myJobIds = new Set(myJobs.map(j => j.id));
      const myInternshipIds = new Set(myInternships.map(i => i.internshipId));

      const jobLookup = new Map(myJobs.map(j => [j.id, j]));
      const internshipLookup = new Map(myInternships.map(i => [i.internshipId, i]));

      // 3. Filter applications for this company
      const companyApps = allApps.filter(app => {
        if (app.applicationType === 'JOB') {
          return myJobIds.has(app.jobId);
        } else if (app.applicationType === 'INTERNSHIP') {
          return myInternshipIds.has(app.jobId);
        }
        return false;
      });

      // Enrich applications with Job/Internship details
      const enrichedApps = companyApps.map(app => {
        let title = 'Unknown Title';
        if (app.applicationType === 'JOB') {
          title = jobLookup.get(app.jobId)?.title || 'Job Opening';
        } else if (app.applicationType === 'INTERNSHIP') {
          title = internshipLookup.get(app.jobId)?.title || 'Internship';
        }
        return { ...app, listingTitle: title };
      });

      setApplications(enrichedApps);

      // 4. Fetch details for unique students in the apps list
      const uniqueStudentIds = [...new Set(enrichedApps.map(app => app.studentId))];
      const studentMap = new Map();

      await Promise.all(
        uniqueStudentIds.map(async (sid) => {
          try {
            const studentRes = await axios.get(`/api/students/${sid}`);
            if (studentRes.data) {
              studentMap.set(sid, studentRes.data);
            }
          } catch (e) {
            console.error(`Error loading student profile for ID ${sid}:`, e);
          }
        })
      );
      
      setStudentDetailsMap(studentMap);

    } catch (error) {
      console.error('Error fetching applications data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicationsData();
  }, [authState.userId, authState.userName]);

  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      // PUT /api/applications/status/{applicationId}?status=SELECTED&companyId=XYZ
      await axios.put(`/api/applications/status/${appId}?status=${newStatus}&companyId=${authState.userId}`);
      
      // Update local state
      setApplications(applications.map(app => 
        app.applicationId === appId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update candidate status: ' + (error.response?.data?.message || 'Access Denied'));
    }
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-950">Review Candidates</h1>
        <p className="text-slate-600 mt-1">Examine student credentials, review resumes, and process selections.</p>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
          <User className="mx-auto h-12 w-12 text-slate-350 mb-4" />
          <h3 className="text-lg font-semibold text-slate-900">No applications received yet</h3>
          <p className="text-slate-500 mt-1">Once candidates apply to your job or internship postings, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {applications.map((app) => {
            const studentInfo = studentDetailsMap.get(app.studentId);
            return (
              <div key={app.applicationId} className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div>
                  {/* Card Header (Position & Status) */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider ${app.applicationType === 'JOB' ? 'bg-indigo-50 text-indigo-700' : 'bg-brand-50 text-brand-700'}`}>
                        {app.applicationType}
                      </span>
                      <h3 className="text-base font-bold text-slate-950 mt-1">
                        {app.listingTitle}
                      </h3>
                    </div>

                    <div>
                      {app.status === 'SELECTED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                          <CheckCircle className="h-3 w-3" /> Selected
                        </span>
                      )}
                      {app.status === 'REJECTED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-100">
                          <XCircle className="h-3 w-3" /> Rejected
                        </span>
                      )}
                      {app.status === 'APPLIED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
                          <Clock className="h-3 w-3" /> Pending Review
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Candidate Details */}
                  {studentInfo ? (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-slate-400 shrink-0" />
                        <span className="text-sm font-bold text-slate-900">{studentInfo.name}</span>
                        <span className="text-xs text-slate-400">({studentInfo.email})</span>
                      </div>

                      {studentInfo.college && (
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <GraduationCap className="h-4 w-4 text-slate-400 shrink-0" />
                          <span>{studentInfo.college} {studentInfo.education ? `— ${studentInfo.education}` : ''}</span>
                        </div>
                      )}

                      {studentInfo.phoneNumber && (
                        <div className="flex items-center gap-2 text-sm text-slate-650">
                          <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                          <span>{studentInfo.phoneNumber}</span>
                        </div>
                      )}

                      {studentInfo.skills && (
                        <div className="flex items-start gap-2 text-sm">
                          <Sparkles className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                          <div className="flex flex-wrap gap-1">
                            {studentInfo.skills.split(',').map((skill, idx) => (
                              <span key={idx} className="text-xs bg-slate-50 border border-slate-150 text-slate-700 px-2 py-0.5 rounded">
                                {skill.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {studentInfo.resumeLink && (
                        <div className="pt-2">
                          <a
                            href={studentInfo.resumeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-brand-600 hover:text-brand-700 font-bold transition-all"
                          >
                            Candidate Portfolio Link <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic mt-2">Loading candidate profile details...</p>
                  )}
                </div>

                {/* Candidate Attachments and Decision Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* File uploaded path */}
                  <div>
                    {app.message ? (
                      <a
                        href={`/${app.message}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-brand-600 hover:underline font-semibold"
                      >
                        <FileText className="h-4 w-4 text-slate-400" /> View Uploaded Resume <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 italic">No document attached</span>
                    )}
                  </div>

                  {/* Accept/Reject triggers */}
                  {app.status === 'APPLIED' && (
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => handleUpdateStatus(app.applicationId, 'REJECTED')}
                        className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(app.applicationId, 'SELECTED')}
                        className="px-3 py-1.5 bg-emerald-650 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                      >
                        Select Candidate
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
