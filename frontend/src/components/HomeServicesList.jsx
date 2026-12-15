import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mainVideo from '../assets/main.mp4';

const SERVICES_LIST = [
  {
    num: '01',
    title: 'AI-Integrated Solutions & Intelligent Automation',
    tag: 'Intelligence',
    desc: 'Machine learning, computer vision, NLP, and autonomous decision pipelines embedded directly into your operations.',
    highlights: ['Custom ML & LLM Pipelines', 'Computer Vision & NLP', 'Predictive Analytics'],
  },
  {
    num: '02',
    title: 'Industrial Automation & Smart Control Systems',
    tag: 'Industry 4.0',
    desc: 'PLC & SCADA engineering, real-time IoT sensor telemetry, and smart factory control dashboards built for precision.',
    highlights: ['PLC & SCADA Engineering', 'Real-Time IoT Telemetry', 'Smart Factory Control'],
  },
  {
    num: '03',
    title: 'Custom Software, Web & Mobile Development',
    tag: 'Engineering',
    desc: 'High-performance web platforms, native iOS/Android applications, and rapid MVPs crafted for scale.',
    highlights: ['Full-Stack Web Systems', 'iOS & Android Apps', 'Scalable APIs'],
  },
  {
    num: '04',
    title: 'Business Process Automation',
    tag: 'Efficiency',
    desc: 'Eliminate repetitive bottlenecks with automated document pipelines, CRM/ERP sync, and scheduled workflows.',
    highlights: ['CRM & ERP Automation', 'Document Pipelines', 'Scheduled Operations'],
  },
  {
    num: '05',
    title: 'Enterprise Solutions & System Integration',
    tag: 'Architecture',
    desc: 'Unify legacy systems, cloud microservices, POS networks, and third-party APIs into one secure ecosystem.',
    highlights: ['Legacy Modernization', 'POS & Retail Mesh', 'Cloud Microservices'],
  },
  {
    num: '06',
    title: 'Hardware & Technology Solutions',
    tag: 'Silicon & Edge',
    desc: 'Custom PCB & circuit design, embedded controllers, and seamless hardware-software infrastructure.',
    highlights: ['Embedded Controllers', 'Custom PCB Design', 'Retail & Edge Hardware'],
  },
  {
    num: '07',
    title: 'Digital Transformation & IT Consulting',
    tag: 'Strategy',
    desc: 'Strategic technology roadmaps, DevOps modernization, and architecture audits designed for long-term resilience.',
    highlights: ['Technology Roadmaps', 'DevOps & Cloud Strategy', 'Security Audits'],
  },
];

/* ─── Unique Minimalist Architectural SVG Art per Service ─── */
function ServiceBlueprintArt({ index }) {
  return (
    <svg viewBox="0 0 320 200" className="w-full h-full opacity-90" fill="none">
      {/* Subtle architectural grid */}
      <defs>
        <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill="url(#bpGrid)" />

      {/* Outer orbital ring */}
      <motion.circle
        cx="160"
        cy="100"
        r="72"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '160px', originY: '100px' }}
      />
      <motion.circle
        cx="160"
        cy="100"
        r="48"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '160px', originY: '100px' }}
      />

      {/* Dynamic Pattern by Service Index */}
      {index === 0 && (
        <g stroke="#ffffff" strokeWidth="1.2">
          <circle cx="160" cy="100" r="10" fill="#ffffff" />
          <circle cx="105" cy="65" r="5" fill="#171717" />
          <circle cx="215" cy="65" r="5" fill="#171717" />
          <circle cx="105" cy="135" r="5" fill="#171717" />
          <circle cx="215" cy="135" r="5" fill="#171717" />
          <line x1="160" y1="100" x2="105" y2="65" opacity="0.5" />
          <line x1="160" y1="100" x2="215" y2="65" opacity="0.5" />
          <line x1="160" y1="100" x2="105" y2="135" opacity="0.5" />
          <line x1="160" y1="100" x2="215" y2="135" opacity="0.5" />
        </g>
      )}
      {index === 1 && (
        <g stroke="#ffffff" strokeWidth="1.5">
          <path d="M55,100 L95,100 L110,65 L130,135 L150,80 L170,120 L190,60 L210,130 L225,100 L265,100" opacity="0.85" />
          <circle cx="190" cy="60" r="4" fill="#ffffff" />
        </g>
      )}
      {index === 2 && (
        <g stroke="#ffffff" strokeWidth="1.2">
          <rect x="92" y="52" width="136" height="86" rx="8" fill="rgba(255,255,255,0.03)" />
          <line x1="92" y1="70" x2="228" y2="70" opacity="0.4" />
          <rect x="195" y="76" width="44" height="74" rx="7" fill="#0a0a0b" stroke="#ffffff" />
        </g>
      )}
      {index === 3 && (
        <g stroke="#ffffff" strokeWidth="1.3">
          <rect x="64" y="84" width="38" height="32" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="141" y="84" width="38" height="32" rx="6" fill="#ffffff" />
          <rect x="218" y="84" width="38" height="32" rx="6" fill="rgba(255,255,255,0.06)" />
          <line x1="102" y1="100" x2="141" y2="100" strokeDasharray="3 3" />
          <line x1="179" y1="100" x2="218" y2="100" strokeDasharray="3 3" />
        </g>
      )}
      {index === 4 && (
        <g stroke="#ffffff" strokeWidth="1.2">
          <polygon points="160,46 212,76 212,124 160,154 108,124 108,76" fill="rgba(255,255,255,0.04)" />
          <line x1="160" y1="46" x2="160" y2="154" opacity="0.35" />
          <line x1="108" y1="76" x2="212" y2="124" opacity="0.35" />
          <line x1="212" y1="76" x2="108" y2="124" opacity="0.35" />
          <circle cx="160" cy="100" r="7" fill="#ffffff" />
        </g>
      )}
      {index === 5 && (
        <g stroke="#ffffff" strokeWidth="1.3">
          <rect x="128" y="68" width="64" height="64" rx="8" fill="rgba(255,255,255,0.05)" />
          <rect x="144" y="84" width="32" height="32" rx="4" fill="#ffffff" />
          {[78, 92, 108, 122].map((y) => (
            <React.Fragment key={y}>
              <line x1="106" y1={y} x2="128" y2={y} opacity="0.6" />
              <line x1="192" y1={y} x2="214" y2={y} opacity="0.6" />
            </React.Fragment>
          ))}
        </g>
      )}
      {index === 6 && (
        <g stroke="#ffffff" strokeWidth="1.3">
          <path d="M80,140 Q130,130 160,100 T240,56" strokeWidth="2" />
          <circle cx="80" cy="140" r="4" fill="#737373" />
          <circle cx="160" cy="100" r="5" fill="#d4d4d8" />
          <circle cx="240" cy="56" r="6" fill="#ffffff" />
        </g>
      )}
    </svg>
  );
}

export default function HomeServicesList() {
  const [activeIdx, setActiveIdx] = useState(0);
  const videoRef = useRef(null);

  // Pause the background video whenever it scrolls out of view to save GPU/CPU
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-12 sm:py-16 lg:py-20 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Split: Left Header + List (No Boxes) | Right Floating Globe Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Header + Clean Editorial List */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 sm:mb-10"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-400/90 mb-3 block">
                Our Services
              </span>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                What we <span className="text-neutral-400">deliver.</span>
              </h2>
            </motion.div>

            <div className="border-t border-white/[0.1]">
              {SERVICES_LIST.map((svc, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.div
                    key={svc.num}
                    initial={{ opacity: 0, x: -22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to="/services"
                      onMouseEnter={() => setActiveIdx(idx)}
                      className="group relative block border-b border-white/[0.08] py-3 sm:py-3.5 cursor-pointer transition-colors"
                    >
                      {/* Animated left accent line for active row */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-400 to-blue-500 transition-all duration-300 ${
                          isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
                        }`}
                      />

                      <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${isActive ? 'pl-4 sm:pl-5' : 'pl-0 group-hover:pl-3'}`}>
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span
                            className={`text-xs font-mono font-bold tracking-widest transition-colors ${
                              isActive ? 'text-sky-400' : 'text-neutral-600 group-hover:text-neutral-400'
                            }`}
                          >
                            {svc.num}
                          </span>
                          <h3
                            className={`text-base sm:text-xl font-bold tracking-tight transition-colors ${
                              isActive ? '!text-white' : '!text-neutral-400 group-hover:!text-neutral-200'
                            }`}
                          >
                            {svc.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Wide Rounded-Corner Looping Animation Video with Shaded Fade */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative h-60 sm:h-80 lg:h-96 w-full rounded-3xl flex items-center justify-center overflow-hidden">
              <video
                ref={videoRef}
                src={mainVideo}
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover rounded-3xl mix-blend-screen brightness-110 contrast-125 select-none pointer-events-none"
                style={{
                  maskImage: 'radial-gradient(ellipse 76% 74% at 50% 50%, black 38%, transparent 94%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 76% 74% at 50% 50%, black 38%, transparent 94%)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-[#0a0a0b]/80" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/80 via-transparent to-[#0a0a0b]/80" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
