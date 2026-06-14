import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Briefcase, MapPin, DollarSign, Calendar, FileText, CheckCircle, ShieldAlert } from 'lucide-react';

export default function PostJob() {
  const { authState } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [companyProfile, setCompanyProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    deadline: '',
  });

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        const response = await axios.get(`/api/company/${authState.userId}`);
        if (response.data) {
          setCompanyProfile(response.data);
        }
      } catch (error) {
        console.error('Error fetching company profile:', error);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchCompanyProfile();
  }, [authState.userId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    setSubmitting(true);

    const companyName = companyProfile?.name || authState.userName || 'Generic Company';

    // Parse salary
    const salaryVal = parseFloat(formData.salary) || 0.0;

    try {
      // Endpoint: POST /api/jobs/post?companyId=XYZ
      const response = await axios.post(`/api/jobs/post?companyId=${authState.userId}`, {
        companyId: authState.userId,
        companyName: companyName,
        title: formData.title,
        description: formData.description,
        location: formData.location,
        salary: salaryVal,
        deadline: formData.deadline ? new Date(formData.deadline) : null,
      });

      setMessage('Job posted successfully!');
      setTimeout(() => {
        navigate('/company/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Error posting job:', error);
      setIsError(true);
      setMessage(error.response?.data || 'Failed to post job. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingProfile) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-4rem)]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-650"></div>
      </div>
    );
  }

  // Ensure they have setup a company profile first!
  if (!companyProfile) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Company Profile Required</h2>
        <p className="text-slate-500 mb-6">You must complete your company profile details before posting any job vacancies.</p>
        <button
          onClick={() => navigate('/company/profile')}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors"
        >
          Complete Profile
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 sm:p-10">
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-950">Post Job Vacancy</h1>
          <p className="text-slate-600 mt-1">Publish a full-time position for students to apply</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
            {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Job Title
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Briefcase className="h-5 w-5" />
              </div>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={formData.title}
                onChange={handleChange}
                className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="Software Engineer Intern / Full Stack Developer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Location
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="New York, NY / Remote"
                />
              </div>
            </div>

            {/* Salary */}
            <div>
              <label htmlFor="salary" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Annual Salary (USD)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <DollarSign className="h-5 w-5" />
                </div>
                <input
                  id="salary"
                  name="salary"
                  type="number"
                  required
                  value={formData.salary}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="85000"
                />
              </div>
            </div>

            {/* Application Deadline */}
            <div>
              <label htmlFor="deadline" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Application Deadline
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="h-5 w-5" />
                </div>
                <input
                  id="deadline"
                  name="deadline"
                  type="date"
                  required
                  value={formData.deadline}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Job Description
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 text-slate-400">
                <FileText className="h-5 w-5" />
              </div>
              <textarea
                id="description"
                name="description"
                required
                rows={6}
                value={formData.description}
                onChange={handleChange}
                className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="Describe the job duties, requirements, expectations, and ideal candidate details..."
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/company/dashboard')}
              className="flex-1 py-3 border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Publishing...' : 'Publish Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
