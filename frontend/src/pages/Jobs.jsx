import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiUploadCloud,
  FiBriefcase,
  FiUser,
  FiMail,
  FiPhone,
  FiArrowRight,
  FiCheckCircle,
} from 'react-icons/fi';
import PageHeader from '../components/PageHeader';

const Jobs = () => {
  const [formData, setFormData] = useState({ jobTitle: '', applicantName: '', email: '', phone: '' });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const API = import.meta.env.VITE_API_URL;
  const CAREERS_EMAIL = 'messiorasolutions@gmail.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      // 1. Use backend API when VITE_API_URL is configured
      if (API) {
        let cvUrl = '';
        if (file) {
          const fd = new FormData();
          fd.append('cv', file);
          const uploadRes = await fetch(`${API}/api/upload/cv`, {
            method: 'POST',
            body: fd,
          });
          const uploadData = await uploadRes.json();
          cvUrl = uploadData.url;
        }

        const res = await fetch(`${API}/api/jobs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, cvUrl: cvUrl || '/placeholder.pdf' }),
        });

        if (res.ok) {
          setStatus('Application submitted successfully! Our team will be in touch.');
          setFormData({ jobTitle: '', applicantName: '', email: '', phone: '' });
          setFile(null);
          return;
        }
      }

      // 2. Temporary zero-backend mode: Netlify Forms (stores CV file) + FormSubmit email alert
      const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      let delivered = false;

      if (!isLocal) {
        try {
          const netlifyFd = new FormData();
          netlifyFd.append('form-name', 'careers');
          netlifyFd.append('jobTitle', formData.jobTitle);
          netlifyFd.append('applicantName', formData.applicantName);
          netlifyFd.append('email', formData.email);
          netlifyFd.append('phone', formData.phone);
          if (file) netlifyFd.append('cv', file);

          const netlifyRes = await fetch('/', {
            method: 'POST',
            body: netlifyFd,
          });
          if (netlifyRes.ok) delivered = true;
        } catch {
          // Fall through to FormSubmit
        }
      }

      try {
        const emailRes = await fetch(`https://formsubmit.co/ajax/${CAREERS_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Career Application: ${formData.jobTitle} — ${formData.applicantName}`,
            _template: 'table',
            _captcha: 'false',
            Position: formData.jobTitle,
            Applicant: formData.applicantName,
            Email: formData.email,
            Phone: formData.phone || 'Not provided',
            CV_File: file ? `${file.name} (stored in Netlify Forms)` : 'Not attached',
          }),
        });
        if (emailRes.ok) delivered = true;
      } catch {
        // Handled below if neither succeeded
      }

      if (delivered) {
        setStatus('Application submitted successfully! Our team will be in touch.');
        setFormData({ jobTitle: '', applicantName: '', email: '', phone: '' });
        setFile(null);
      } else {
        setStatus('Error submitting application. Please try again.');
      }
    } catch {
      setStatus('Network error. Failed to submit.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-[#090a0d] border border-white/[0.09] text-white px-3.5 py-2.5 text-base sm:text-sm rounded-xl focus:outline-none focus:border-sky-400/70 focus:ring-1 focus:ring-sky-400/25 transition-all placeholder:text-neutral-600';

  return (
    <div className="pt-24 sm:pt-28 pb-14 sm:pb-16 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full blur-[160px]"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.06), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader
          eyebrow="Careers"
          title="Join"
          highlight="Our Team"
          className="mb-6"
        />

        {/* Modern Application Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto rounded-3xl border border-white/[0.09] bg-gradient-to-b from-neutral-900/75 to-[#0b0c10] p-5 sm:p-7 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden"
        >
          <div className="pb-3.5 mb-4 border-b border-white/[0.08]">
            <h3 className="text-base font-bold !text-white">Submit Your Application</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Enter your details and upload your resume below.
            </p>
          </div>

          {status && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-3 mb-4 rounded-xl border text-xs font-medium flex items-center gap-2.5 ${
                status.includes('success')
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-red-500/10 text-red-400 border-red-500/30'
              }`}
            >
              {status.includes('success') && <FiCheckCircle className="flex-shrink-0" size={15} />}
              <span>{status}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em] flex items-center gap-1.5">
                  <FiBriefcase className="text-sky-300" size={12} /> Position
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em] flex items-center gap-1.5">
                  <FiUser className="text-sky-300" size={12} /> Full Name
                </label>
                <input
                  type="text"
                  name="applicantName"
                  value={formData.applicantName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em] flex items-center gap-1.5">
                  <FiMail className="text-sky-300" size={12} /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em] flex items-center gap-1.5">
                  <FiPhone className="text-sky-300" size={12} /> Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="pt-1"
            >
              <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em] mb-1.5 block">
                Resume / CV (PDF, DOC)
              </label>
              <label className="flex flex-col items-center justify-center w-full min-h-[68px] py-3 px-4 border border-dashed border-white/[0.14] rounded-2xl cursor-pointer bg-[#090a0d] hover:bg-white/[0.03] hover:border-sky-400/40 transition-all group">
                <div className="flex items-center gap-3 px-4">
                  {file ? (
                    <>
                      <FiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <div className="text-left">
                        <p className="text-xs font-semibold text-white truncate max-w-[220px] sm:max-w-xs">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-neutral-400">Click to replace file</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <FiUploadCloud className="w-5 h-5 text-neutral-500 group-hover:text-sky-300 transition-colors flex-shrink-0" />
                      <p className="text-xs text-neutral-400 group-hover:text-neutral-200 transition-colors">
                        <span className="font-semibold text-white">Click to upload</span> or drag &amp; drop{' '}
                        <span className="text-neutral-500 ml-1">(PDF, DOC, DOCX)</span>
                      </p>
                    </>
                  )}
                </div>
                <input
                  id="dropzone-file"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                  required
                  className="hidden"
                />
              </label>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="pt-1 flex items-center justify-end"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitting}
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-neutral-200 disabled:opacity-60 text-neutral-950 font-semibold text-sm shadow-[0_0_25px_rgba(255,255,255,0.12)] transition-all cursor-pointer w-full sm:w-auto"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                <FiArrowRight size={15} />
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Jobs;
