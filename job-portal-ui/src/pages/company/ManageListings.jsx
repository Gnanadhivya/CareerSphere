import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Briefcase, ClipboardList, MapPin, DollarSign, Calendar, Trash2, Edit3, X, CheckCircle, ShieldAlert } from 'lucide-react';

export default function ManageListings() {
  const { authState } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [internships, setInternships] = useState([]);
  const [companyProfile, setCompanyProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('jobs');
  
  // Edit modals state
  const [editingJob, setEditingJob] = useState(null);
  const [editingInternship, setEditingInternship] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch company profile first to get name for internship filtering
      const profileRes = await axios.get(`/api/company/${authState.userId}`);
      if (profileRes.data) {
        setCompanyProfile(profileRes.data);
      }

      // Fetch all jobs and filter
      const jobsRes = await axios.get('/api/jobs/all');
      if (Array.isArray(jobsRes.data)) {
        setJobs(jobsRes.data.filter(j => j.companyId === authState.userId));
      }

      // Fetch all internships and filter by companyName
      const internshipsRes = await axios.get('/api/internships');
      if (Array.isArray(internshipsRes.data)) {
        const cName = profileRes.data?.name || authState.userName || '';
        setInternships(internshipsRes.data.filter(i => 
          i.companyName && i.companyName.toLowerCase() === cName.toLowerCase()
        ));
      }
    } catch (error) {
      console.error('Error fetching company listings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [authState.userId, authState.userName]);

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job listing?')) return;
    try {
      await axios.delete(`/api/jobs/delete/${jobId}`);
      setJobs(jobs.filter(j => j.id !== jobId));
      alert('Job listing deleted successfully');
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job listing');
    }
  };

  const handleDeleteInternship = async (internshipId) => {
    if (!window.confirm('Are you sure you want to delete this internship listing?')) return;
    try {
      await axios.delete(`/api/internships/${internshipId}?role=COMPANY`);
      setInternships(internships.filter(i => i.internshipId !== internshipId));
      alert('Internship listing deleted successfully');
    } catch (error) {
      console.error('Error deleting internship:', error);
      alert('Failed to delete internship listing');
    }
  };

  const handleUpdateJobSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    try {
      const response = await axios.put(`/api/jobs/update/${editingJob.id}`, editingJob);
      setJobs(jobs.map(j => j.id === editingJob.id ? response.data : j));
      setMessage('Job updated successfully!');
      setTimeout(() => setEditingJob(null), 1000);
    } catch (error) {
      console.error('Error updating job:', error);
      setIsError(true);
      setMessage('Failed to update job details.');
    }
  };

  const handleUpdateInternshipSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    try {
      const response = await axios.put(`/api/internships/${editingInternship.internshipId}?role=COMPANY`, editingInternship);
      setInternships(internships.map(i => i.internshipId === editingInternship.internshipId ? response.data : i));
      setMessage('Internship updated successfully!');
      setTimeout(() => setEditingInternship(null), 1000);
    } catch (error) {
      console.error('Error updating internship:', error);
      setIsError(true);
      setMessage('Failed to update internship details.');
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
        <h1 className="text-3xl font-bold text-slate-950">Manage Listings</h1>
        <p className="text-slate-600 mt-1">Edit or remove your active job and internship postings</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-8">
        <button
          onClick={() => setActiveTab('jobs')}
          className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'jobs' 
              ? 'border-brand-600 text-brand-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          💼 Active Jobs ({jobs.length})
        </button>
        <button
          onClick={() => setActiveTab('internships')}
          className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'internships' 
              ? 'border-brand-600 text-brand-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          🎓 Active Internships ({internships.length})
        </button>
      </div>

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        jobs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500">You haven't posted any job openings yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 leading-snug">{job.title}</h3>
                  <p className="text-sm font-semibold text-brand-650 mt-1">{companyProfile?.name}</p>
                  <p className="text-sm text-slate-600 mt-4 line-clamp-3 leading-relaxed">
                    {job.description || 'No description provided.'}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-col text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {job.location || 'Remote'}
                    </span>
                    <span className="flex items-center gap-1 mt-1">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                      {job.salary ? `${job.salary.toLocaleString()}/yr` : 'Not Specified'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingJob(job)}
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteJob(job.id)}
                      className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Internships Tab */}
      {activeTab === 'internships' && (
        internships.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500">You haven't posted any internship openings yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((internship) => (
              <div key={internship.internshipId} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 leading-snug">{internship.title}</h3>
                  <p className="text-sm font-semibold text-brand-650 mt-1">{companyProfile?.name}</p>
                  <p className="text-xs text-slate-500 mt-2 bg-slate-50 w-fit px-2 py-0.5 rounded border border-slate-100">
                    {internship.category} ({internship.duration})
                  </p>
                  {internship.skills && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {internship.skills.split(',').map((s, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-col text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {internship.location || 'Remote'} ({internship.workMode})
                    </span>
                    <span className="flex items-center gap-1 mt-1">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                      {internship.stipend || 'Unpaid'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingInternship(internship)}
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteInternship(internship.internshipId)}
                      className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Edit Job Modal */}
      {editingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <button onClick={() => setEditingJob(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer">
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-slate-950 mb-6">Edit Job Opening</h2>
            {message && (
              <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
                {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
                <span>{message}</span>
              </div>
            )}
            <form onSubmit={handleUpdateJobSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Title</label>
                <input
                  type="text"
                  required
                  value={editingJob.title}
                  onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                  className="block w-full rounded-lg border border-slate-350 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Location</label>
                  <input
                    type="text"
                    required
                    value={editingJob.location}
                    onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                    className="block w-full rounded-lg border border-slate-350 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Salary (USD/yr)</label>
                  <input
                    type="number"
                    required
                    value={editingJob.salary}
                    onChange={(e) => setEditingJob({ ...editingJob, salary: parseFloat(e.target.value) })}
                    className="block w-full rounded-lg border border-slate-350 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description</label>
                <textarea
                  required
                  rows={4}
                  value={editingJob.description}
                  onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
                  className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                  className="flex-1 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Internship Modal */}
      {editingInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <button onClick={() => setEditingInternship(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer">
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-slate-950 mb-6">Edit Internship Opening</h2>
            {message && (
              <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
                {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
                <span>{message}</span>
              </div>
            )}
            <form onSubmit={handleUpdateInternshipSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Internship Title</label>
                <input
                  type="text"
                  required
                  value={editingInternship.title}
                  onChange={(e) => setEditingInternship({ ...editingInternship, title: e.target.value })}
                  className="block w-full rounded-lg border border-slate-350 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
                  <input
                    type="text"
                    required
                    value={editingInternship.category}
                    onChange={(e) => setEditingInternship({ ...editingInternship, category: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Duration</label>
                  <input
                    type="text"
                    required
                    value={editingInternship.duration}
                    onChange={(e) => setEditingInternship({ ...editingInternship, duration: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Stipend</label>
                  <input
                    type="text"
                    required
                    value={editingInternship.stipend}
                    onChange={(e) => setEditingInternship({ ...editingInternship, stipend: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Work Mode</label>
                  <select
                    value={editingInternship.workMode}
                    onChange={(e) => setEditingInternship({ ...editingInternship, workMode: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Onsite">Onsite</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Location</label>
                  <input
                    type="text"
                    required
                    value={editingInternship.location}
                    onChange={(e) => setEditingInternship({ ...editingInternship, location: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Skills Required</label>
                  <input
                    type="text"
                    required
                    value={editingInternship.skills}
                    onChange={(e) => setEditingInternship({ ...editingInternship, skills: e.target.value })}
                    className="block w-full rounded-lg border border-slate-355 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingInternship(null)}
                  className="flex-1 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
