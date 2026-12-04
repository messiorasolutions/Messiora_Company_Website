import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiCode, FiShield, FiLayers, FiCpu, FiUser } from 'react-icons/fi';
import messioraOfficeImg from '../assets/messiora-office.jpg';
import t1 from '../assets/t1.jpeg';

const LEADERS = [
  {
    name: 'Sankalpa Lokuliyanage',
    role: 'Founder & CEO',
    location: 'SL · South Korea',
    photo: t1,
    bio: "Leading Messiora's cross-border technology strategy, enterprise architecture, and applied R&D across Sri Lanka and South Korea.",
    qualifications: [
      {
        region: 'United Kingdom',
        title: 'BSc. (Hons.) Computer Science',
        detail: 'Specialized in Software Engineering · First Class',
        icon: FiCode,
      },
      {
        region: 'Singapore',
        title: 'PGD in Cybersecurity',
        detail: 'Batch Top Graduate',
        icon: FiShield,
      },
      {
        region: 'South Korea',
        title: 'MSc in Software',
        detail: 'Kyungpook National University (Ongoing)',
        icon: FiLayers,
      },
      {
        region: 'South Korea',
        title: 'Software & Forest Engineering R&D',
        detail: 'Applied Systems Research & Development',
        icon: FiCpu,
      },
    ],
  },
];

const FadeIn = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function About() {
  return (
    <div className="pt-20 pb-16 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[160px]"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.06), transparent 70%)' }}
      />

      {/* =================== DARK MAIN SECTION (COLLAGE + STORY) =================== */}
      <section className="pt-4 pb-10 sm:pt-6 sm:pb-12 bg-[#0a0a0b] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Single Architectural Editorial Visual */}
            <FadeIn className="lg:col-span-6 px-3 sm:px-0">
              <div className="relative max-w-md mx-auto">
                {/* Offset Asymmetric Wireframe Frame */}
                <div className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl border border-sky-400/20 bg-sky-500/[0.02]" />

                {/* Subtle Top-Left Architectural Dot Grid Accent */}
                <div
                  className="pointer-events-none absolute -top-5 -left-5 w-28 h-28 opacity-35 -z-10"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                />

                {/* Main Sculpted Asymmetric Image Container */}
                <div className="relative overflow-hidden rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl border border-white/[0.14] bg-neutral-950 shadow-[0_30px_80px_rgba(0,0,0,0.75)] aspect-[4/5] group">
                  <img
                    src={messioraOfficeImg}
                    alt="Messiora Solutions Office"
                    className="w-full h-full object-cover object-center contrast-[1.03] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  {/* Subtle Edge Vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/80 via-transparent to-black/10" />
                </div>
              </div>
            </FadeIn>

            {/* Right: Who We Are Story */}
            <FadeIn delay={0.1} className="lg:col-span-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-sky-400/90 block mb-2.5">
                About Our Company
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight !text-white mb-5 leading-[1.15]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                We're a Trusted Technology &amp; Innovation Partner
              </h2>

              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
                Messiora is a cross-border technology company with roots in Sri Lanka and South Korea. We partner closely with founders and organizations worldwide, turning complex challenges into clean, dependable systems built for real-world growth.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Cross-border technology teams operating across Sri Lanka and South Korea.',
                  'Connected delivery spanning web, mobile, automation, POS, and hardware.',
                  'Trusted by growing businesses locally and internationally, including Australia.',
                ].map((point, idx) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-3 text-sm text-neutral-300"
                  >
                    <FiCheckCircle className="text-sky-400 mt-0.5 flex-shrink-0" size={16} />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-neutral-950 font-semibold text-xs sm:text-sm hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Start a Project <FiArrowRight />
                  </motion.button>
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.15] bg-white/[0.04] text-white hover:bg-white/[0.1] hover:border-white/30 font-semibold text-xs sm:text-sm transition-colors"
                >
                  View Our Services
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* =================== BOTTOM DARK LEADERSHIP SECTION =================== */}
      <section className="relative bg-[#07080a] text-white border-t border-white/[0.08] pt-16 pb-20 sm:pt-20 sm:pb-24 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div
          className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[300px] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.05), transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-left mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-sky-400/90 block mb-2.5">
              Leadership
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight !text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Our Dedicated{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-blue-400">
                Leadership
              </span>
            </h2>
          </FadeIn>

          <div
            className={`grid grid-cols-1 gap-6 lg:gap-8 items-stretch ${
              LEADERS.length > 1 ? 'lg:grid-cols-2' : ''
            }`}
          >
            {LEADERS.map((leader, leaderIdx) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: leaderIdx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-white/[0.09] bg-gradient-to-b from-neutral-900/75 to-[#0b0c10] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.6)] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top Profile Header: Studio Portrait + Name & Bio */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                    <div className="relative p-1 rounded-2xl bg-gradient-to-b from-sky-400/35 via-blue-500/15 to-white/[0.03] shadow-[0_14px_36px_rgba(0,0,0,0.5)] flex-shrink-0">
                      <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-neutral-950 flex items-center justify-center">
                        {leader.photo ? (
                          <img
                            src={leader.photo}
                            alt={`${leader.name} — ${leader.role}`}
                            className="w-full h-full object-cover object-top contrast-[1.03] hover:scale-[1.04] transition-transform duration-700"
                          />
                        ) : (
                          <FiUser className="w-9 h-9 text-neutral-600" />
                        )}
                      </div>
                    </div>

                    <div className="text-center sm:text-left">
                      <h3
                        className="text-xl sm:text-2xl font-bold !text-white tracking-tight"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {leader.name}
                      </h3>

                      <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/10 border border-sky-400/20 text-sky-300">
                          {leader.role}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.04] border border-white/[0.08] text-neutral-400">
                          {leader.location}
                        </span>
                      </div>

                      <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed mt-3 max-w-2xl">
                        {leader.bio}
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-white/[0.08] my-5" />

                  {/* Stacked Qualifications or Placeholder */}
                  {leader.qualifications.length > 0 ? (
                    <div
                      className={
                        LEADERS.length === 1
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-3'
                          : 'space-y-2'
                      }
                    >
                      {leader.qualifications.map((q, idx) => {
                        const Icon = q.icon;
                        return (
                          <motion.div
                            key={q.title}
                            initial={{ opacity: 0, x: 16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.4, delay: 0.1 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.025] border border-white/[0.08] hover:border-sky-400/30 hover:bg-white/[0.04] transition-all duration-300"
                          >
                            <div className="flex items-start sm:items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                                <Icon size={13} />
                              </div>
                              <div>
                                <h4 className="text-xs font-semibold !text-white leading-snug">{q.title}</h4>
                                <p className="text-[11px] text-neutral-400 leading-snug">{q.detail}</p>
                              </div>
                            </div>
                            <span className="self-start sm:self-center flex-shrink-0 text-[9px] font-mono uppercase tracking-wider text-neutral-400 bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 rounded-full">
                              {q.region}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-44 rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] flex flex-col items-center justify-center text-center p-6">
                      <span className="text-xs font-medium text-neutral-400">
                        Credentials &amp; Experience
                      </span>
                      <span className="text-[11px] text-neutral-600 mt-1">
                        Ready to add second leadership profile details
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
