import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCpu,
  FiSettings,
  FiCode,
  FiTrendingUp,
  FiServer,
  FiHardDrive,
  FiZap,
  FiLayers,
  FiActivity,
  FiCheck,
} from 'react-icons/fi';
import GlobalPresence from '../components/GlobalPresence';
import ClientLogos from '../components/ClientLogos';
import HomeServicesList from '../components/HomeServicesList';

/* ─── Smooth fade-in wrapper ─── */
const FadeIn = ({ children, className = '', delay = 0, y = 30 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ─── Mouse-tracking Spotlight Card ─── */
function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-3xl border border-white/[0.08] bg-neutral-900/80 backdrop-blur-md transition-colors duration-300 hover:border-white/25 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.09), transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/* ─── Animated signal bars ─── */
function SignalBars() {
  return (
    <div className="flex items-end gap-1.5 h-10 mt-6 opacity-80">
      {[40, 75, 55, 95, 65, 85, 50, 90, 70, 100, 60, 80].map((h, i) => (
        <motion.div
          key={i}
          className="w-1.5 rounded-full bg-gradient-to-t from-neutral-600 to-white"
          animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`] }}
          transition={{
            duration: 1.6 + (i % 4) * 0.3,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: i * 0.08,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Section divider line ─── */
function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="h-px bg-gradient-to-r from-transparent via-neutral-700/60 to-transparent" />
    </div>
  );
}

/* ─── MAIN HOME COMPONENT ─── */
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // Parallax transforms
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  const stackLayers = [
    {
      step: '01',
      title: 'Hardware & Embedded',
      desc: 'Custom PCBs, embedded controllers, and ruggedized edge devices engineered for real-world reliability.',
    },
    {
      step: '02',
      title: 'Industrial Control & IoT',
      desc: 'PLC, SCADA, and real-time sensor telemetry connecting physical machinery to live operational dashboards.',
    },
    {
      step: '03',
      title: 'Enterprise Software & Cloud',
      desc: 'Scalable web, mobile, and distributed backend platforms integrating your entire business ecosystem.',
    },
    {
      step: '04',
      title: 'AI & Intelligent Automation',
      desc: 'Predictive models, computer vision, and autonomous workflows that continuously optimize performance.',
    },
  ];

  return (
    <div className="w-full bg-transparent text-white min-h-screen overflow-x-clip relative z-10">
      {/* =================== HERO SECTION =================== */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
      >
        {/* Subtle Ambient Lighting Effect Behind Sphere */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 lg:left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[480px] lg:w-[560px] h-[300px] sm:h-[480px] lg:h-[560px] rounded-full blur-[120px] sm:blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="lg:w-[50%] max-w-xl max-lg:mx-auto lg:ml-auto lg:mr-0 lg:max-w-none text-center lg:text-left rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(10,10,11,0.58)_0%,transparent_75%)] lg:bg-none py-4 lg:py-0">
            <motion.h1
              initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Intelligent Systems.{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-blue-400">
                Built to Scale.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-neutral-300 max-w-md sm:max-w-lg lg:max-w-xl mx-auto lg:mx-0 mt-4 sm:mt-5 leading-relaxed"
            >
              From AI &amp; industrial automation to custom web &amp; mobile software, process workflows, enterprise integration, smart hardware, and digital transformation, all crafted as one unified stack.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(56,189,248,0.28)' }}
                  whileTap={{ scale: 0.96 }}
                  className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-200 shadow-[0_0_24px_rgba(56,189,248,0.18)] transition-all duration-300 cursor-pointer"
                >
                  Start a Project
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* =================== CLIENT LOGOS MARQUEE =================== */}
      <ClientLogos />

      {/* =================== SERVICES EDITORIAL LIST =================== */}
      <HomeServicesList />

      <SectionDivider />

      {/* =================== WHY MESSIORA (MINIMAL EDITORIAL) =================== */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-44 xl:pl-72">
            {/* Top Statement */}
            <FadeIn className="mb-10 sm:mb-12 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-400/90 mb-3 block">
              Why MESSIORA
            </span>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 leading-[1.08]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Engineered as One.{' '}
              <span className="text-neutral-400">Built for Scale.</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Software, automation, and hardware engineered together as one unified system.
            </p>
          </FadeIn>

          {/* Clean Minimal List Below */}
          <div className="border-t border-white/[0.1]">
            {[
              {
                num: '01',
                title: 'Web, CRM, POS & Hardware',
                desc: 'Everything built and connected under one roof.',
              },
              {
                num: '02',
                title: 'Island-Wide & Global Delivery',
                desc: 'Serving enterprises locally and internationally.',
              },
              {
                num: '03',
                title: 'Security & R&D Driven',
                desc: 'Engineered for speed, reliability, and scale.',
              },
              {
                num: '04',
                title: '24/7 Post-Launch Support',
                desc: 'Dedicated support long after your system goes live.',
              },
            ].map((item, i) => (
              <FadeIn key={item.num} delay={i * 0.06}>
                <div className="border-b border-white/[0.08] py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono font-bold text-sky-400/80">
                      {item.num}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 sm:text-right pl-8 sm:pl-0">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* =================== OUR PRESENCE (WORLD MAP) =================== */}
      <GlobalPresence />

      {/* =================== CTA =================== */}
      <section className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[220px] sm:h-[300px] rounded-full blur-[120px] sm:blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)' }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400 mb-4 block">
              Let's Work Together
            </span>
            <h2
              className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.08]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Have a project <span className="text-neutral-400">in mind?</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-md mx-auto mb-9 leading-relaxed">
              Tell us what you need. We’ll help you build, launch, and grow it smoothly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.15)] cursor-pointer"
                >
                  Start a Project <FiArrowRight />
                </motion.button>
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/30 text-white font-medium text-sm transition-all"
              >
                View Our Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
