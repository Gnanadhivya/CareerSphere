import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { User, Mail, GraduationCap, Phone, Sparkles, Link as LinkIcon, CheckCircle, ShieldAlert } from 'lucide-react';

export default function StudentProfile() {
  const { authState, updateUserNameState } = useContext(AuthContext);
  const [profileExists, setProfileExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: authState.userEmail || '',
    education: '',
    phoneNumber: '',
    college: '',
    skills: '',
    resumeLink: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`/api/students/${authState.userId}`);
        if (response.data) {
          setFormData({
            name: response.data.name || '',
            email: response.data.email || authState.userEmail || '',
            education: response.data.education || '',
            phoneNumber: response.data.phoneNumber || '',
            college: response.data.college || '',
            skills: response.data.skills || '',
            resumeLink: response.data.resumeLink || '',
          });
          setProfileExists(true);
          updateUserNameState(response.data.name);
        }
      } catch (error) {
        console.error('Profile not found, user needs to create one:', error);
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
        const response = await axios.put(`/api/students/${authState.userId}/profile?role=STUDENT`, {
          id: authState.userId,
          ...formData,
        });
        setMessage('Profile updated successfully!');
        updateUserNameState(response.data.name);
      } else {
        // Create profile
        const response = await axios.post('/api/students/add', {
          id: authState.userId,
          ...formData,
        });
        setMessage('Profile created successfully!');
        setProfileExists(true);
        updateUserNameState(response.data.name);
      }
    } catch (error) {
      console.error('Error saving student profile:', error);
      setIsError(true);
      setMessage(error.response?.data?.message || 'Failed to save profile. Please check credentials and try again.');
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
      <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 sm:p-10 relative">
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-950">Student Profile</h1>
          <p className="text-slate-600 mt-1">Configure your professional details and resume information</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
            {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-5 w-5" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Address (read-only)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  disabled
                  value={formData.email}
                  className="pl-10 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-500 shadow-sm text-sm cursor-not-allowed"
                />
              </div>
            </div>

            {/* College */}
            <div>
              <label htmlFor="college" className="block text-sm font-semibold text-slate-700 mb-1.5">
                College / University
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <input
                  id="college"
                  name="college"
                  type="text"
                  value={formData.college}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="State University"
                />
              </div>
            </div>

            {/* Education Degree */}
            <div>
              <label htmlFor="education" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Education / Degree
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <input
                  id="education"
                  name="education"
                  type="text"
                  value={formData.education}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="B.S. in Computer Science"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Phone className="h-5 w-5" />
                </div>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label htmlFor="skills" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Skills (comma separated)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  value={formData.skills}
                  onChange={handleChange}
                  className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                  placeholder="React, Java, Spring Boot, SQL"
                />
              </div>
            </div>
          </div>

          {/* Resume Link */}
          <div>
            <label htmlFor="resumeLink" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Portfolio or Resume Link (Google Drive, Dropbox, etc.)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <LinkIcon className="h-5 w-5" />
              </div>
              <input
                id="resumeLink"
                name="resumeLink"
                type="url"
                value={formData.resumeLink}
                onChange={handleChange}
                className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                placeholder="https://drive.google.com/..."
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors cursor-pointer"
            >
              {profileExists ? 'Update Profile' : 'Complete Setup'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
