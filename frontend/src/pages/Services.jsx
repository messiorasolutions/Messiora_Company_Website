import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
} from 'react-icons/fi';
import PageHeader from '../components/PageHeader';

const SERVICES = [
  {
    id: 1,
    span: 'lg:col-span-6',
    twoColFeatures: true,
    title: 'AI-Integrated Solutions & Intelligent Automation',
    short: 'Practical machine learning, computer vision, and automated workflows tailored to your daily operations.',
    features: [
      'Custom ML & predictive models',
      'Computer vision & image analysis',
      'Natural language & chat assistants',
      'Automated document & data workflows',
    ],
  },
  {
    id: 2,
    span: 'lg:col-span-6',
    twoColFeatures: true,
    title: 'Industrial Automation & Smart Control Systems',
    short: 'Reliable PLC, SCADA, and IoT sensor systems built for real-time monitoring and factory control.',
    features: [
      'PLC & SCADA system development',
      'IoT device & sensor integration',
      'Live operational dashboards',
      'Automated quality inspection',
    ],
  },
  {
    id: 3,
    span: 'lg:col-span-4',
    twoColFeatures: false,
    title: 'Custom Software, Web & Mobile Development',
    short: 'Fast, maintainable web platforms, mobile apps, and POS systems built around how your business works.',
    features: [
      'Full-stack web applications',
      'iOS & Android mobile apps',
      'Point of Sales (POS) systems',
      'Custom APIs & rapid MVPs',
    ],
  },
  {
    id: 4,
    span: 'lg:col-span-4',
    twoColFeatures: false,
    title: 'Business Process Automation',
    short: 'Remove manual bottlenecks by connecting your CRM, reporting, and repetitive back-office tasks.',
    features: [
      'CRM & ERP workflow sync',
      'Automated reporting & alerts',
      'Data & document processing',
      'Scheduled task pipelines',
    ],
  },
  {
    id: 5,
    span: 'lg:col-span-4',
    twoColFeatures: false,
    title: 'Enterprise Solutions & System Integration',
    short: 'Connect legacy software, cloud infrastructure, and third-party tools into one dependable system.',
    features: [
      'Legacy system modernization',
      'Cloud architecture & migration',
      'Third-party API integration',
      'Access control & data pipelines',
    ],
  },
  {
    id: 6,
    span: 'lg:col-span-6',
    twoColFeatures: true,
    title: 'Hardware & Technology Solutions',
    short: 'Custom embedded controllers, PCB design, and retail hardware deployed alongside our software.',
    features: [
      'Embedded controller systems',
      'Custom PCB & circuit design',
      'Retail POS & barcode hardware',
      'Network & device setup',
    ],
  },
  {
    id: 7,
    span: 'lg:col-span-6',
    twoColFeatures: true,
    title: 'Digital Transformation & IT Consulting',
    short: 'Clear technical roadmaps, architecture reviews, and hands-on guidance for growing teams.',
    features: [
      'Technology & product roadmaps',
      'Cloud & DevOps strategy',
      'Security & code audits',
      'Infrastructure planning',
    ],
  },
];

function SpotlightServiceCard({ service, index }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const num = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.04] to-[#0c0d11] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.55)] hover:border-sky-400/35 transition-colors duration-300 ${service.span}`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.12), transparent 60%)`,
        }}
      />

      {/* Subtle Top Border Shimmer */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Card Header: Number + Action */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold tracking-[0.22em] text-sky-400">
              {num}
            </span>
            <span className="h-px w-8 bg-sky-400/35" />
          </div>

          <Link
            to="/contact"
            aria-label={`Start a project for ${service.title}`}
            className="w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-sky-400/35 group-hover:bg-sky-500/10 transition-all"
          >
            <FiArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Title & Summary */}
        <h2
          className="text-xl sm:text-2xl font-bold !text-white leading-snug tracking-tight mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {service.title}
        </h2>
        <p className="text-neutral-400 text-sm leading-relaxed mb-6">
          {service.short}
        </p>

        {/* Hairline Divider */}
        <div className="h-px bg-gradient-to-r from-white/[0.1] via-white/[0.05] to-transparent mb-5" />

        {/* Capabilities */}
        <ul
          className={
            service.twoColFeatures
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5'
              : 'space-y-2.5'
          }
        >
          {service.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-300 leading-snug">
              <span className="w-4 h-4 rounded-full bg-sky-500/15 border border-sky-400/25 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FiCheck size={10} />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Link */}
      <div className="relative z-10 mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-neutral-300 hover:text-sky-300 transition-colors group/link"
        >
          <span>Start a Project</span>
          <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" size={13} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-x-clip">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-[520px] h-[520px] rounded-full bg-sky-500/[0.06] blur-[160px]" />
      <div className="pointer-events-none absolute top-[45%] right-0 w-[440px] h-[440px] rounded-full bg-blue-600/[0.05] blur-[160px] translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader
          eyebrow="What We Offer"
          title="Our"
          highlight="Services"
          description="End-to-end software, AI, automation, and hardware engineering crafted for dependable real-world scale."
          className="mb-10 sm:mb-14"
        />

        {/* ── Clean 2-3-2 Bento Grid (No Images) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-16 sm:mb-20">
          {SERVICES.map((service, index) => (
            <SpotlightServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-white/[0.04] via-[#0d1017] to-[#0a0a0b] p-8 sm:p-12 text-center"
        >
          {/* Subtle Dot Grid & Ambient Glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full blur-[110px]"
            style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.16), transparent 70%)' }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3
              className="text-2xl sm:text-3xl font-bold !text-white mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Need a Custom Solution?
            </h3>
            <p className="text-neutral-400 text-sm sm:text-base mb-7 leading-relaxed">
              Every business is unique. Tell us your challenge and we'll architect the perfect solution, from a simple automation to a full enterprise platform.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-white hover:bg-neutral-200 text-neutral-950 font-semibold rounded-full transition-all text-sm cursor-pointer"
              >
                Start a Conversation <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
