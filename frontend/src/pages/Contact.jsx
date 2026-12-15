import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import PageHeader from '../components/PageHeader';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const [focused, setFocused] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const API = import.meta.env.VITE_API_URL;
  const CONTACT_EMAIL = 'messiorasolutions@gmail.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      // 1. Use backend API when VITE_API_URL is configured
      if (API) {
        const res = await fetch(`${API}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setStatus('Success! Your message has been sent to our team.');
          setFormData({ name: '', email: '', phone: '', message: '' });
          return;
        }
      }

      // 2. Temporary zero-backend mode: Netlify Forms (in production) + FormSubmit email delivery
      const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      let delivered = false;

      if (!isLocal) {
        try {
          const netlifyBody = new URLSearchParams({
            'form-name': 'contact',
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          });
          const netlifyRes = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: netlifyBody.toString(),
          });
          if (netlifyRes.ok) delivered = true;
        } catch {
          // Fall through to FormSubmit
        }
      }

      try {
        const emailRes = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Messiora Contact Inquiry from ${formData.name}`,
            _template: 'table',
            _captcha: 'false',
            Name: formData.name,
            Email: formData.email,
            Phone: formData.phone || 'Not provided',
            Message: formData.message,
          }),
        });
        if (emailRes.ok) delivered = true;
      } catch {
        // Handled below if neither succeeded
      }

      if (delivered) {
        setStatus('Success! Your message has been sent to our team.');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('Error sending message. Please try again or email us directly.');
      }
    } catch {
      setStatus('Network error. Failed to reach server. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name) =>
    `w-full bg-[#090a0d] border ${
      focused === name
        ? 'border-sky-400/70 shadow-[0_0_16px_rgba(56,189,248,0.14)]'
        : 'border-white/[0.09]'
    } text-white px-3.5 py-2.5 text-base sm:text-sm rounded-xl focus:outline-none transition-all duration-300 placeholder:text-neutral-600`;

  return (
    <div className="pt-24 sm:pt-28 pb-14 sm:pb-16 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-hidden">
      {/* BG effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_25%,rgba(56,189,248,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_75%,rgba(59,130,246,0.05),transparent_50%)] pointer-events-none" />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader
          eyebrow="Connectivity"
          title="Get In"
          highlight="Touch"
          description="Collaborate with the team building tomorrow. Let's start the dialogue."
          className="mb-7"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 space-y-3"
          >
            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              whileHover={{ x: 6, scale: 1.01 }}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/25 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-sky-400 group-hover:text-neutral-950 transition-colors duration-300">
                <FiMapPin size={16} />
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block">
                  Location
                </span>
                <p className="text-sm font-medium text-white mt-0.5 leading-snug">
                  558 High Level Rd, Pannipitiya, Sri Lanka
                </p>
              </div>
            </motion.div>

            {/* Phone Numbers */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              whileHover={{ x: 6, scale: 1.01 }}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/25 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-sky-400 group-hover:text-neutral-950 transition-colors duration-300">
                <FiPhone size={16} />
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block">
                  Phone
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-0.5">
                  <a
                    href="tel:+821048320845"
                    className="text-sm font-medium text-white hover:text-neutral-300 transition-colors"
                  >
                    +82 10 4832 0845
                  </a>
                  <span className="hidden sm:inline text-neutral-500">/</span>
                  <a
                    href="tel:+94778602219"
                    className="text-sm font-medium text-white hover:text-neutral-300 transition-colors"
                  >
                    +94 77 860 2219
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              whileHover={{ x: 6, scale: 1.01 }}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/25 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-sky-400 group-hover:text-neutral-950 transition-colors duration-300">
                <FiMail size={16} />
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block">
                  Email
                </span>
                <a
                  href="mailto:messiorasolutions@gmail.com"
                  className="text-sm font-medium text-white hover:text-neutral-300 transition-colors mt-0.5 inline-block break-all"
                >
                  messiorasolutions@gmail.com
                </a>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 rounded-3xl border border-white/[0.09] bg-gradient-to-b from-neutral-900/75 to-[#0b0c10] p-5 sm:p-7 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden"
          >
            <div className="pb-3.5 mb-4 border-b border-white/[0.08]">
              <h3 className="text-base font-bold !text-white">Send a Message</h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Tell us about your project and we will get back to you promptly.
              </p>
            </div>

            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className={`p-3 mb-4 rounded-xl border text-xs font-medium flex items-center gap-2.5 ${
                    status.includes('Success')
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-red-500/10 text-red-400 border-red-500/30'
                  }`}
                >
                  {status.includes('Success') && <FiCheckCircle className="flex-shrink-0" size={15} />}
                  <span>{status}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em]">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                  required
                  className={inputClass('name')}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em]">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    required
                    className={inputClass('email')}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocused('phone')}
                    onBlur={() => setFocused('')}
                    className={inputClass('phone')}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1"
              >
                <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.16em]">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  required
                  rows="3"
                  className={`${inputClass('message')} resize-none`}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="pt-1 flex items-center justify-end"
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -1, boxShadow: '0 14px 36px rgba(255,255,255,0.16)' }}
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting}
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-neutral-200 disabled:opacity-60 text-neutral-950 font-semibold text-sm shadow-[0_0_25px_rgba(255,255,255,0.12)] transition-all cursor-pointer w-full sm:w-auto"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
