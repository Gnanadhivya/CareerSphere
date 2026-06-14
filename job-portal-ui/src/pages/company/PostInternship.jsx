import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { ClipboardList, MapPin, DollarSign, Calendar, FileText, CheckCircle, ShieldAlert, Sparkles } from 'lucide-react';

export default function PostInternship() {
  const { authState } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [companyProfile, setCompanyProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    duration: '',
    stipend: '',
    location: '',
    workMode: 'Remote',
    skills: '',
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

    try {
      // Endpoint: POST /api/internships?role=COMPANY
      const response = await axios.post(`/api/internships?role=COMPANY`, {
        companyName: companyName,
        title: formData.title,
        category: formData.category,
        duration: formData.duration,
        stipend: formData.stipend,
        location: formData.location,
        workMode: formData.workMode,
        skills: formData.skills,
        status: 'OPEN',
      });

      setMessage('Internship posted successfully!');
      setTimeout(() => {
        navigate('/company/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Error posting internship:', error);
      setIsError(true);
      setMessage(error.response?.data?.message || 'Failed to post internship. Please check fields.');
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
        <p className="text-slate-500 mb-6">You must complete your company profile details before posting any internship vacancies.</p>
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
          <h1 className="text-3xl font-extrabold text-slate-950">Post Internship Position</h1>
          <p className="text-slate-600 mt-1">Publish a training opportunity for student candidates</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
            {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Internship Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Internship Title
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <ClipboardList className="h-5 w-5" />
              </div>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={formData.title}
                onChange={handleChange}
                className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="Software Engineer Intern / Marketing Associate"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Category
              </label>
              <input
                id="category"
                name="category"
                type="text"
                required
                value={formData.category}
                onChange={handleChange}
                className="block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="Software Development, Finance, HR"
              />
            </div>

            {/* Duration */}
            <div>
              <label htmlFor="duration" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Duration (e.g. 3 Months, 6 Months)
              </label>
              <input
                id="duration"
                name="duration"
                type="text"
                required
                value={formData.duration}
                onChange={handleChange}
                className="block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="3 Months"
              />
            </div>

            {/* Stipend */}
            <div>
              <label htmlFor="stipend" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Stipend (e.g. $1500/mo, Unpaid)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <DollarSign className="h-5 w-5" />
                </div>
                <input
                  id="stipend"
                  name="stipend"
                  type="text"
                  required
                  value={formData.stipend}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="$1000/mo"
                />
              </div>
            </div>

            {/* Work Mode */}
            <div>
              <label htmlFor="workMode" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Work Mode
              </label>
              <select
                id="workMode"
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
                className="block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
              >
                <option value="Remote">Remote</option>
                <option value="Onsite">Onsite</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  placeholder="San Francisco, CA / Remote"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label htmlFor="skills" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Skills Required (comma separated)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  required
                  value={formData.skills}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="Python, Java, Git, React"
                />
              </div>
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
              {submitting ? 'Publishing...' : 'Publish Internship'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
