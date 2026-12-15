import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SmoothImage from './SmoothImage';

import worldMapImg from '../assets/a80503e179ffff4ff39ef7b6b5dadb97.webp';
import slFlag from '../assets/sl.webp';
import koreaFlag from '../assets/korea.webp';
import singaporeFlag from '../assets/singapore.webp';
import ausiFlag from '../assets/ausi.webp';

/* ─── Country Presence Data (percentage coordinates matched to worldMapImg) ─── */
const PRESENCE_COUNTRIES = [
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    role: 'Client Delivery',
    description:
      'Delivering scalable web platforms, mobile apps, and intelligent automation systems for businesses across Sri Lanka.',
    pin: { x: 71.2, y: 58.8 },
    flag: slFlag,
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    role: 'Client Delivery',
    description:
      'Delivering enterprise platforms, POS solutions, and custom digital systems for clients and organizations in South Korea.',
    pin: { x: 77.8, y: 44.5 },
    flag: koreaFlag,
  },
  {
    id: 'singapore',
    name: 'Singapore',
    role: 'Client Delivery',
    description:
      'Delivering modern web platforms and digital hospitality experiences, including Hub & Spoke Cafe, for clients in Singapore.',
    pin: { x: 77.8, y: 60.5 },
    flag: singaporeFlag,
    labelPlacement: 'top',
  },
  {
    id: 'australia',
    name: 'Australia',
    role: 'Client Delivery',
    description:
      'Delivering custom mobile applications and reliable digital solutions for clients in Australia.',
    pin: { x: 84.5, y: 77.5 },
    flag: ausiFlag,
  },
];

export default function GlobalPresence() {
  const [activeId, setActiveId] = useState('sri-lanka');
  const activeCountry =
    PRESENCE_COUNTRIES.find((c) => c.id === activeId) || PRESENCE_COUNTRIES[0];

  // Preload all flag banners so switching countries is instant
  useEffect(() => {
    PRESENCE_COUNTRIES.forEach((c) => {
      const img = new Image();
      img.src = c.flag;
    });
  }, []);

  return (
    <section className="pt-10 pb-8 sm:pt-12 sm:pb-10 relative overflow-hidden bg-[#0a0a0b] text-white border-y border-white/[0.06]">
      {/* Subtle architectural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(#52525b 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-2 sm:mb-0 relative z-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400 mb-2.5 block">
            Client Footprint
          </span>
          <h2
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Our <span className="text-neutral-400">Clients</span> Worldwide
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Countries where our clients trust us to engineer and deliver their digital systems.
          </p>
        </motion.div>

        {/* Interactive World Map + Floating Card (No Box — smooth shaded fade into background) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full mt-2 sm:-mt-8 md:-mt-12 lg:-mt-24"
        >
          <div className="relative w-full">
            {/* Map Image (Monochrome silver-gray mix with smooth radial/edge fade) */}
            <SmoothImage
              src={worldMapImg}
              alt="Messiora Global Presence World Map highlighting Sri Lanka, South Korea, Singapore, and Australia"
              showPlaceholder={false}
              eager
              className="w-full h-auto block select-none grayscale contrast-125 brightness-95"
              style={{
                maskImage: 'radial-gradient(ellipse 88% 80% at 52% 52%, black 50%, transparent 98%)',
                WebkitMaskImage: 'radial-gradient(ellipse 88% 80% at 52% 52%, black 50%, transparent 98%)',
              }}
              draggable={false}
            />

            {/* Soft shaded gradient blend on all 4 sides */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-[#0a0a0b]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-transparent to-[#0a0a0b]/85" />

            {/* SVG Overlay for Network Arcs & Leader Line */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              {/* Network Connection Arcs between the 4 countries */}
              <g
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.22"
                strokeDasharray="0.8 0.8"
              >
                <path d="M 71.2 58.8 Q 74.5 49 77.8 44.5" />
                <path d="M 71.2 58.8 Q 74.6 61.2 77.8 60.5" />
                <path d="M 77.8 44.5 Q 79.4 52.5 77.8 60.5" />
                <path d="M 77.8 60.5 Q 81.8 68.5 84.5 77.5" />
                <path d="M 71.2 58.8 Q 77.2 70 84.5 77.5" />
                <path d="M 77.8 44.5 Q 83.5 60 84.5 77.5" />
              </g>

              {/* Active Leader Line from selected pin to Floating Card on left (desktop) */}
              <motion.polyline
                key={activeCountry.id}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                points={`${activeCountry.pin.x},${activeCountry.pin.y} ${activeCountry.pin.x - 4},${activeCountry.pin.y - 8} 31,${activeCountry.pin.y - 8}`}
                fill="none"
                stroke="#ef4444"
                strokeWidth="0.28"
                className="hidden lg:block"
              />
              <circle
                cx="31"
                cy={activeCountry.pin.y - 8}
                r="0.55"
                fill="#ef4444"
                className="hidden lg:block"
              />
            </svg>

            {/* Interactive Country Pins */}
            {PRESENCE_COUNTRIES.map((country, idx) => {
              const isSelected = country.id === activeId;
              return (
                <motion.button
                  key={country.id}
                  type="button"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.25 + idx * 0.12, type: 'spring', stiffness: 300, damping: 20 }}
                  onClick={() => setActiveId(country.id)}
                  onMouseEnter={() => setActiveId(country.id)}
                  style={{ left: `${country.pin.x}%`, top: `${country.pin.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 -m-2 p-2 z-10 group cursor-pointer focus:outline-none"
                  aria-label={`Select ${country.name}`}
                >
                  {/* Pulsing ring */}
                  {isSelected && (
                    <span className="absolute inset-0 -m-2.5 rounded-full bg-red-500/35 animate-ping pointer-events-none" />
                  )}
                  {/* Outer white ring + red core */}
                  <span
                    className={`relative flex items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'w-5 h-5 bg-white border-neutral-900 shadow-[0_0_20px_rgba(239,68,68,0.85)] scale-110'
                        : 'w-4 h-4 bg-white/90 border-neutral-800 hover:scale-110'
                    }`}
                  >
                    <span
                      className={`rounded-full bg-red-600 ${
                        isSelected ? 'w-2.5 h-2.5' : 'w-2 h-2'
                      }`}
                    />
                  </span>

                  {/* Country Label Pill (hidden on very small phones to prevent overlap; shown on sm+) */}
                  <span
                    className={`hidden sm:inline-block absolute left-1/2 -translate-x-1/2 ${
                      country.labelPlacement === 'top' ? 'bottom-6' : 'top-6'
                    } whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold border shadow-md transition-all duration-300 ${
                      isSelected
                        ? 'bg-white text-neutral-950 border-white'
                        : 'bg-neutral-950/90 text-neutral-200 border-white/25 group-hover:bg-white group-hover:text-neutral-950'
                    }`}
                  >
                    {country.name}
                  </span>
                </motion.button>
              );
            })}

            {/* Floating Country Card (overlay on desktop, stacked below on mobile) */}
            <div className="hidden lg:block lg:absolute lg:left-5 lg:top-1/2 lg:-translate-y-1/2 lg:w-[300px] z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCountry.id}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white rounded-2xl border border-neutral-200 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden"
                >
                  {/* Flag Banner */}
                  <div className="h-36 w-full overflow-hidden border-b border-neutral-200 bg-neutral-100 relative">
                    <SmoothImage
                      src={activeCountry.flag}
                      alt={`${activeCountry.name} flag`}
                      eager
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold !text-neutral-900 mb-0.5">{activeCountry.name}</h3>
                    <p className="text-xs font-semibold text-neutral-500 mb-3">
                      {activeCountry.role}
                    </p>
                    <p className="text-[13px] text-neutral-600 leading-relaxed">
                      {activeCountry.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile / Tablet Country Selector + Card (below map so map stays unobstructed on smaller screens) */}
          <div className="mt-5 lg:hidden max-w-lg mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              {PRESENCE_COUNTRIES.map((country) => {
                const isSelected = country.id === activeId;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => setActiveId(country.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white text-neutral-950 border-white shadow-md'
                        : 'bg-white/[0.04] text-neutral-300 border-white/[0.12] hover:border-white/30'
                    }`}
                  >
                    {country.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCountry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl border border-neutral-200 shadow-lg overflow-hidden"
              >
                <div className="h-36 sm:h-44 w-full overflow-hidden border-b border-neutral-200 bg-neutral-100 relative">
                  <SmoothImage
                    src={activeCountry.flag}
                    alt={`${activeCountry.name} flag`}
                    eager
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold !text-neutral-900 mb-0.5">{activeCountry.name}</h3>
                  <p className="text-xs font-semibold text-neutral-500 mb-3">
                    {activeCountry.role}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {activeCountry.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
