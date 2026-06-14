import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Building, Globe, Mail, Link as LinkIcon, CheckCircle, ShieldAlert } from 'lucide-react';

export default function CompanyProfile() {
  const { authState, updateUserNameState } = useContext(AuthContext);
  const [profileExists, setProfileExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    website: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`/api/company/${authState.userId}`);
        if (response.data) {
          setFormData({
            name: response.data.name || '',
            industry: response.data.industry || '',
            website: response.data.website || '',
          });
          setProfileExists(true);
          updateUserNameState(response.data.name);
        }
      } catch (error) {
        console.error('Company profile not found, needs to setup:', error);
        setProfileExists(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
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

    try {
      if (profileExists) {
        // Update profile
        const response = await axios.put(`/api/company/${authState.userId}/profile?role=COMPANY`, {
          id: authState.userId,
          ...formData,
        });
        setMessage('Company profile updated successfully!');
        updateUserNameState(response.data.name);
      } else {
        // Create profile
        const response = await axios.post('/api/company/add', {
          id: authState.userId,
          ...formData,
        });
        setMessage('Company profile created successfully!');
        setProfileExists(true);
        updateUserNameState(response.data.name);
      }
    } catch (error) {
      console.error('Error saving company profile:', error);
      setIsError(true);
      setMessage(error.response?.data?.message || 'Failed to save company profile. Please try again.');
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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 sm:p-10">
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-950">Company Profile</h1>
          <p className="text-slate-600 mt-1">Configure details for your organization displayed to applicants</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
            {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Corporate Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Building className="h-5 w-5" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="Acme Corporation"
                />
              </div>
            </div>

            {/* Industry Category */}
            <div>
              <label htmlFor="industry" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Industry
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Globe className="h-5 w-5" />
                </div>
                <input
                  id="industry"
                  name="industry"
                  type="text"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="Software / IT, Finance, Biotechnology"
                />
              </div>
            </div>

            {/* Website URL */}
            <div>
              <label htmlFor="website" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Corporate Website
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <LinkIcon className="h-5 w-5" />
                </div>
                <input
                  id="website"
                  name="website"
                  type="url"
                  required
                  value={formData.website}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="https://www.acme.com"
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors cursor-pointer"
            >
              {profileExists ? 'Update Company Profile' : 'Setup Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
