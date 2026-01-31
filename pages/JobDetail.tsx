
import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, DollarSign, Calendar, Briefcase, ChevronLeft, CheckCircle2, Sparkles, Phone, Mail, Upload, User as UserIcon, X, Send } from 'lucide-react';
import { mockJobs } from '../services/mockData';
import { Job, User } from '../types';

interface JobDetailProps {
  user: User | null;
}

const JobDetail: React.FC<JobDetailProps> = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [job, setJob] = useState<Job | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [resumeName, setResumeName] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    experience: '',
    currentLocation: '',
    expectedSalary: ''
  });

  useEffect(() => {
    const foundJob = mockJobs.find(j => j.id === id);
    if (foundJob) {
      setJob(foundJob);
    } else {
      navigate('/jobs');
    }
  }, [id, navigate, user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeName(e.target.files[0].name);
    }
  };

  const handleApplyClick = () => setShowApplyForm(true);

  if (!job) return null;

  return (
    <div className="bg-neutral-50 min-h-screen py-12 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/jobs" className="inline-flex items-center text-primary font-bold mb-8 hover:opacity-70 transition-standard group">
          <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Career Listings
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <article className="bg-white rounded-[40px] md:rounded-[60px] shadow-2xl border border-neutral-100 overflow-hidden">
              <div className="p-8 md:p-14 border-b border-neutral-100 bg-primary text-white relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]"></div>
                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase">
                    <Briefcase className="w-3.5 h-3.5 text-accent" />
                    <span>{job.category}</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-6 text-blue-100 text-sm font-medium">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-accent" /> {job.location}</span>
                    <span className="flex items-center"><DollarSign className="w-4 h-4 mr-2 text-accent" /> {job.salary}</span>
                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-accent" /> {job.postedAt}</span>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-14 space-y-12">
                <div className="bg-primary/5 rounded-[35px] p-8 border border-primary/10 relative">
                  <div className="flex items-center space-x-3 text-primary font-black uppercase text-[10px] tracking-widest mb-4">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>Placement Leadership Verified Role</span>
                  </div>
                  <p className="text-neutral-700 italic leading-relaxed text-lg font-medium">"Connect with top-tier employers through our exclusive global network. This role has been hand-selected for our elite talent pool."</p>
                </div>

                <section className="space-y-4">
                  <h3 className="text-2xl font-bold text-primary">Job Description</h3>
                  <p className="text-neutral-600 leading-relaxed text-base font-medium whitespace-pre-wrap">{job.description}</p>
                </section>

                <section className="space-y-6">
                  <h3 className="text-2xl font-bold text-primary">Key Requirements</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-start space-x-3 bg-neutral-50 p-5 rounded-2xl border border-neutral-100">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-neutral-700 font-bold text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="bg-neutral-900 rounded-[40px] p-8 text-white">
                  <h4 className="font-bold text-xl mb-6">Need assistance? Reach our desk:</h4>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-accent/10 p-3 rounded-xl text-accent"><Phone className="w-5 h-5" /></div>
                      <div>
                        <p className="text-[10px] uppercase font-black text-neutral-500 tracking-widest">Call Recruitment</p>
                        <p className="font-bold">+91 98300 12345</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="bg-accent/10 p-3 rounded-xl text-accent"><Mail className="w-5 h-5" /></div>
                      <div>
                        <p className="text-[10px] uppercase font-black text-neutral-500 tracking-widest">Direct Email</p>
                        <p className="font-bold">admin@placementleadership.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-neutral-100 sticky top-28">
              {applied ? (
                <div className="text-center py-6 animate-fade-in">
                  <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-100">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-3">Applied Successfully!</h3>
                  <p className="text-neutral-500 text-sm mb-6 leading-relaxed font-medium">Your details have been sent to our recruitment team.</p>
                  <button onClick={() => setApplied(false)} className="text-primary font-bold text-sm hover:underline">Apply for another role</button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase font-black text-neutral-400 tracking-[0.2em]">Application Status</p>
                    <p className="text-lg font-bold text-green-600 flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Accepting Applications
                    </p>
                  </div>
                  <div className="h-px bg-neutral-100 w-full"></div>
                  <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                    By applying, your profile and resume will be directly reviewed by the Placement Leadership recruitment team.
                  </p>
                  <button
                    onClick={handleApplyClick}
                    className="w-full bg-primary text-white py-5 rounded-3xl font-black uppercase tracking-[0.15em] text-xs shadow-xl shadow-primary/20 hover:scale-[1.03] active:scale-95 transition-all"
                  >
                    Apply Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showApplyForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-md animate-fade-in" onClick={() => setShowApplyForm(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[50px] shadow-2xl overflow-hidden animate-slide-in-bottom max-h-[90vh] overflow-y-auto">
            <div className="bg-primary p-8 md:p-10 text-white flex justify-between items-start">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-display font-bold">Job Application</h2>
                <p className="text-blue-100/70 text-sm font-medium">Applying for: {job.title}</p>
              </div>
              <button onClick={() => setShowApplyForm(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form 
              action="https://api.web3forms.com/submit" 
              method="POST" 
              encType="multipart/form-data" 
              onSubmit={() => setApplied(true)}
              className="p-8 md:p-12 space-y-8"
            >
              {/* Replace YOUR_ACCESS_KEY_HERE with your actual Web3Forms Access Key */}
              <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
              <input type="hidden" name="subject" value={`New Job Application: ${job.title}`} />
              <input type="hidden" name="job_id" value={job.id} />
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-5 h-5" />
                    <input name="name" required className="w-full pl-14 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary font-medium focus:ring-4 focus:ring-primary/5" placeholder="Ex: Rahul Das" defaultValue={formData.fullName} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-5 h-5" />
                    <input name="email" required type="email" className="w-full pl-14 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary font-medium focus:ring-4 focus:ring-primary/5" placeholder="rahul@example.com" defaultValue={formData.email} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-5 h-5" />
                    <input name="phone" required type="tel" className="w-full pl-14 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary font-medium focus:ring-4 focus:ring-primary/5" placeholder="+91 9XXXX XXXXX" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Current Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-5 h-5" />
                    <input name="location" required className="w-full pl-14 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary font-medium focus:ring-4 focus:ring-primary/5" placeholder="Ex: Kolkata, WB" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Professional Resume / CV (PDF/DOCX)</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all ${resumeName ? 'bg-green-50 border-green-200' : 'bg-neutral-50 border-neutral-200 hover:border-primary/40 hover:bg-primary/5'}`}
                >
                  <input name="attachment" type="file" ref={fileInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
                  {resumeName ? (
                    <>
                      <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                      <p className="font-bold text-green-800">{resumeName}</p>
                      <button type="button" onClick={(e) => {e.stopPropagation(); setResumeName(null);}} className="mt-2 text-xs text-red-500 font-bold uppercase underline">Remove</button>
                    </>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-neutral-300 mb-4" />
                      <p className="font-bold text-neutral-700">Click to Upload Resume</p>
                      <p className="text-xs text-neutral-400 mt-2 font-medium">Max file size: 5MB</p>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isApplying}
                  className="w-full bg-primary text-white py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-sm shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Professional Application</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
