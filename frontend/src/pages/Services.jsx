import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import PageHeader from '../components/PageHeader';

const SERVICES = [
  {
    id: 1,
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

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-x-clip">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-0 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] bg-sky-500/[0.04] rounded-full blur-[140px] sm:blur-[180px] pointer-events-none -translate-x-1/3 -translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader
          eyebrow="What We Offer"
          title="Our"
          highlight="Services"
          className="mb-8 sm:mb-10"
        />

        {/* ── Clean Editorial Split View (Desktop) / Inline Accordion (Mobile & Tablet) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-16 sm:mb-20">
          {/* Left: Numbered Service List */}
          <div className="lg:col-span-6 border-t border-white/[0.1]">
            {SERVICES.map((svc, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div key={svc.id} className="border-b border-white/[0.08]">
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative w-full text-left py-4 cursor-pointer transition-colors"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="servicesPageActiveBar"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-400 to-blue-500"
                      />
                    )}

                    <div
                      className={`flex items-baseline gap-4 transition-all duration-300 ${
                        isActive ? 'pl-4 sm:pl-5' : 'pl-0 group-hover:pl-3'
                      }`}
                    >
                      <span
                        className={`text-xs font-mono font-bold tracking-widest transition-colors ${
                          isActive ? 'text-sky-400' : 'text-neutral-600 group-hover:text-neutral-400'
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] font-semibold tracking-tight transition-colors ${
                          isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                        }`}
                      >
                        {svc.title}
                      </span>
                    </div>
                  </motion.button>

                  {/* Mobile & Tablet Inline Details */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="pl-4 sm:pl-5 pb-5 pt-1">
                          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4">
                            {svc.short}
                          </p>
                          <ul className="border-t border-white/[0.08] mb-4">
                            {svc.features.map((feat) => (
                              <li
                                key={feat}
                                className="border-b border-white/[0.06] py-2.5 text-xs sm:text-sm text-neutral-300"
                              >
                                {feat}
                              </li>
                            ))}
                          </ul>
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-sky-300 border-b border-white/25 hover:border-sky-300/60 pb-1 transition-colors group"
                          >
                            <span>Start a Project</span>
                            <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={13} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Clean Minimal Editorial Detail (Desktop lg+) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28 lg:pl-10 lg:border-l lg:border-white/[0.08]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2
                  className="text-xl sm:text-2xl font-bold !text-white leading-snug mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeService.title}
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-7">
                  {activeService.short}
                </p>

                <ul className="border-t border-white/[0.08]">
                  {activeService.features.map((feat, i) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      className="border-b border-white/[0.07] py-3 text-sm text-neutral-300"
                    >
                      {feat}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-sky-300 border-b border-white/25 hover:border-sky-300/60 pb-1 transition-colors group"
                  >
                    <span>Start a Project</span>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={13} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-10 sm:p-12"
        >
          <h3
            className="text-2xl sm:text-3xl font-bold !text-white mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Need a Custom Solution?
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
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
        </motion.div>
      </div>
    </div>
  );
}
