import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { Search, MapPin, DollarSign, Calendar, Clock, FileDown, Upload, X, ShieldAlert, CheckCircle, Tag } from 'lucide-react';

export default function BrowseInternships() {
  const { authState } = useContext(AuthContext);
  const [internships, setInternships] = useState([]);
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [workModeFilter, setWorkModeFilter] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Apply Modal state
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const response = await axios.get('/api/internships');
        if (Array.isArray(response.data)) {
          // Filter out CLOSED internships if wanted, or show all
          setInternships(response.data);
          setFilteredInternships(response.data);
        }
      } catch (error) {
        console.error('Error fetching internships:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  useEffect(() => {
    let result = internships;
    if (searchTerm) {
      result = result.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.skills && item.skills.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    if (locationFilter) {
      result = result.filter(item => 
        item.location && item.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }
    if (workModeFilter) {
      result = result.filter(item => 
        item.workMode && item.workMode.toLowerCase() === workModeFilter.toLowerCase()
      );
    }
    setFilteredInternships(result);
  }, [searchTerm, locationFilter, workModeFilter, internships]);

  const handleApplyClick = (internship) => {
    setSelectedInternship(internship);
    setResumeFile(null);
    setMessage('');
    setIsError(false);
  };

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      setIsError(true);
      setMessage('Please upload a resume file.');
      return;
    }

    setIsApplying(true);
    setMessage('');
    
    const formData = new FormData();
    formData.append('file', resumeFile);
    
    try {
      const response = await axios.post(`/api/applications/apply/${selectedInternship.internshipId}?studentId=${authState.userId}&applicationType=INTERNSHIP`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setIsError(false);
      setMessage('Application submitted successfully!');
      setTimeout(() => {
        setSelectedInternship(null);
      }, 1500);
    } catch (error) {
      console.error('Error applying for internship:', error);
      setIsError(true);
      setMessage(error.response?.data || 'Failed to submit application. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-950">Browse Internships</h1>
        <p className="text-slate-600 mt-1">Acquire real-world experience through structured training opportunities</p>
      </div>

      {/* Filter Row */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Search by title, skills, category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
          />
        </div>
        <div className="w-full md:w-56 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <MapPin className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Filter by location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="pl-10 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
          />
        </div>
        <div className="w-full md:w-48">
          <select
            value={workModeFilter}
            onChange={(e) => setWorkModeFilter(e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
          >
            <option value="">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Onsite">Onsite</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-650"></div>
        </div>
      ) : filteredInternships.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500">No internships found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((internship) => (
            <div key={internship.internshipId} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${internship.status === 'OPEN' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                    {internship.status || 'OPEN'}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {internship.duration || 'Not Specified'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 leading-snug">
                  {internship.title}
                </h3>
                <p className="text-sm font-semibold text-brand-650 mt-1">{internship.companyName}</p>
                
                {internship.category && (
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-2 bg-slate-50 w-fit px-2 py-0.5 rounded border border-slate-100">
                    <Tag className="h-3 w-3 text-slate-400" />
                    <span>{internship.category}</span>
                  </div>
                )}

                {internship.skills && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Required Skills</p>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {internship.skills.split(',').map((skill, idx) => (
                        <span key={idx} className="text-xs bg-slate-100 border border-slate-200 text-slate-750 px-2 py-0.5 rounded-md">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-4 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {internship.location || 'Remote'} ({internship.workMode || 'Remote'})
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-slate-900">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                    {internship.stipend ? `${internship.stipend}` : 'Unpaid'}
                  </span>
                </div>

                <button
                  onClick={() => handleApplyClick(internship)}
                  disabled={internship.status === 'CLOSED'}
                  className="w-full py-2 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white rounded-lg text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  {internship.status === 'CLOSED' ? 'Closed' : 'Apply Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Apply Modal */}
      {selectedInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <button 
              onClick={() => setSelectedInternship(null)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-bold text-slate-950 mb-1">Apply for Internship</h2>
            <p className="text-sm text-slate-500 mb-6">
              Applying to <span className="font-semibold text-slate-900">{selectedInternship.title}</span> at <span className="font-semibold text-brand-650">{selectedInternship.companyName}</span>
            </p>

            {message && (
              <div className={`mb-6 p-4 rounded-lg flex items-start gap-2.5 text-sm ${isError ? 'bg-rose-50 border border-rose-200 text-rose-800' : 'bg-emerald-50 border border-emerald-200 text-emerald-800'}`}>
                {isError ? <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" /> : <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
                <span>{message}</span>
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Upload Resume (PDF, DOCX)
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-brand-500 transition-colors relative">
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="h-8 w-8 text-slate-400 mb-2" />
                    <span className="text-sm font-medium text-slate-600">
                      {resumeFile ? resumeFile.name : 'Click to select or drag resume file'}
                    </span>
                    <span className="text-xs text-slate-400 mt-1">
                      Max file size 10MB
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedInternship(null)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isApplying}
                  className="flex-1 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isApplying ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
