import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FiExternalLink, FiLock, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

import skShot from '../assets/sklabaphone.com.webp';
import coupangShot from '../assets/Coupang Lanka Web.webp';
import edugateShot from '../assets/Edugate Global.webp';
import taprobaneShot from '../assets/Taprobane Cuis.webp';
import mahaviharayaShot from '../assets/Mahaviharaya.c.webp';
import sanghaShot from '../assets/Sanga.webp';
import hubShot from '../assets/hub.webp';
import SmoothImage from './SmoothImage';

const WEB_EXPERIENCES = [
  {
    id: 'sk-labaphone',
    title: 'SK Labaphone',
    domain: 'sklabaphone.com',
    url: 'https://sklabaphone.com/',
    screenshot: skShot,
  },
  {
    id: 'coupang',
    title: 'Coupang Lanka Web',
    domain: 'coupanglanka.com',
    url: 'https://coupanglanka.com/',
    screenshot: coupangShot,
  },
  {
    id: 'edugate',
    title: 'Edugate Global',
    domain: 'edugateglobal.com',
    url: 'https://edugateglobal.com',
    screenshot: edugateShot,
  },
  {
    id: 'taprobane',
    title: 'Taprobane Cuisine',
    domain: 'taprobanechain.com',
    url: 'https://taprobanechain.com/',
    screenshot: taprobaneShot,
  },
  {
    id: 'mahaviharaya',
    title: 'Mahaviharaya Korea',
    domain: 'mahaviharayakr.com',
    url: 'https://mahaviharayakr.com/',
    screenshot: mahaviharayaShot,
  },
  {
    id: 'sangha',
    title: 'Sangha Conference 2027',
    domain: 'sanghaconference2027.com',
    url: 'https://sanghaconference2027.com/',
    screenshot: sanghaShot,
  },
  {
    id: 'hubnspoke',
    title: 'Hub & Spoke Cafe',
    domain: 'hubnspokecafe.com',
    url: 'https://hubnspokecafe.com',
    screenshot: hubShot,
  },
];

function BrowserPreviewCard({ site, isActive }) {
  return (
    <div className="relative w-full h-full bg-neutral-950 overflow-hidden select-none flex items-center justify-center">
      <SmoothImage
        src={site.screenshot}
        alt={`${site.title} desktop preview`}
        eager
        wrapperClassName="w-full h-full"
        className="w-full h-full object-contain object-center"
        draggable={false}
      />
      {isActive && (
        <a
          href={site.url}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-950/85 hover:bg-white text-white hover:text-neutral-950 border border-white/20 backdrop-blur-md text-[11px] font-bold shadow-lg transition-all"
        >
          Visit Live Site <FiExternalLink size={11} />
        </a>
      )}
    </div>
  );
}

export default function WebShowcase() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [spreadX, setSpreadX] = useState(330);

  // Preload all 7 showcase screenshots on mount so cycling is instant
  useEffect(() => {
    WEB_EXPERIENCES.forEach((site) => {
      const img = new Image();
      img.src = site.screenshot;
    });
  }, []);

  // Responsive horizontal spread for side preview cards
  useEffect(() => {
    const updateSpread = () => {
      if (window.innerWidth < 640) setSpreadX(165);
      else if (window.innerWidth < 1024) setSpreadX(250);
      else setSpreadX(330);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  // Scroll-driven progression through all 7 websites
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        WEB_EXPERIENCES.length - 1,
        Math.max(0, Math.floor(latest * WEB_EXPERIENCES.length))
      );
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Support touch swipe on mobile/tablet
  const handlePanEnd = (_e, info) => {
    if (info.offset.x < -45 && activeIndex < WEB_EXPERIENCES.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (info.offset.x > 45 && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  const activeSite = WEB_EXPERIENCES[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative mt-10 border-t border-white/[0.06] h-[130vh] sm:h-[140vh]"
    >
      {/* Sticky Showcase Viewport */}
      <div className="sticky top-16 sm:top-20 pt-6 pb-2 sm:pt-8 sm:pb-4 overflow-hidden">
        {/* Section Header */}
        <div className="text-center mb-5 sm:mb-8 px-4">
          <h2
            className="text-2xl sm:text-5xl font-black tracking-tight text-white uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Web <span className="text-neutral-400">Experiences</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-2 max-w-md mx-auto">
            Scroll to cycle each website into the desktop display.
          </p>
        </div>

        {/* Stage with Side Blurred Previews + Center Desktop Screen */}
        <motion.div
          onPanEnd={handlePanEnd}
          className="relative max-w-6xl mx-auto px-4 touch-pan-y"
        >
          <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[410px]">
            <div className="relative w-full h-[270px] sm:h-[360px] flex items-center justify-center overflow-visible">
              {WEB_EXPERIENCES.map((site, idx) => {
                const offset = idx - activeIndex;
                const isCenter = offset === 0;
                const isVisible = Math.abs(offset) <= 2;
                if (!isVisible) return null;

                return (
                  <motion.div
                    key={site.id}
                    initial={false}
                    animate={{
                      x: offset * spreadX,
                      scale: isCenter ? 1 : Math.abs(offset) === 1 ? 0.82 : 0.66,
                      opacity: isCenter ? 0 : Math.abs(offset) === 1 ? 0.65 : 0.3,
                      zIndex: isCenter ? 0 : 10 - Math.abs(offset),
                    }}
                    transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                    onClick={() => !isCenter && setActiveIndex(idx)}
                    className={`absolute w-[250px] sm:w-[400px] md:w-[480px] aspect-[16/9] rounded-2xl overflow-hidden border border-white/20 shadow-2xl ${
                      !isCenter
                        ? 'cursor-pointer blur-[0.5px] hover:opacity-90 hover:blur-0 transition-[filter,opacity]'
                        : 'pointer-events-none'
                    }`}
                  >
                    <BrowserPreviewCard site={site} isActive={false} />
                  </motion.div>
                );
              })}

              {/* Center Fixed Desktop Monitor Mockup (scales cleanly on phone, tablet & desktop) */}
              <div className="relative z-20 w-full max-w-[92vw] sm:max-w-[520px] md:max-w-[620px]">
                {/* Monitor Bezel */}
                <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-b from-neutral-700 via-neutral-800 to-neutral-900 p-1.5 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)] border border-white/15">
                  {/* Screen Inner */}
                  <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-950 border border-black">
                    {/* Browser Top Chrome */}
                    <div className="bg-neutral-900 border-b border-white/[0.08] px-3 py-1.5 sm:py-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-neutral-600" />
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-neutral-600" />
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-neutral-600" />
                      </div>
                      <div className="flex-1 max-w-[180px] sm:max-w-xs mx-auto bg-neutral-950 border border-white/[0.08] rounded-md px-2.5 py-0.5 sm:py-1 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] text-neutral-300 font-mono truncate">
                        <FiLock size={9} className="text-emerald-400 flex-shrink-0" />
                        <span className="truncate">{activeSite.domain}</span>
                      </div>
                      <div className="w-8 sm:w-10" />
                    </div>

                    {/* Active Website Preview Screen */}
                    <motion.div
                      key={activeSite.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full aspect-[16/9]"
                    >
                      <BrowserPreviewCard site={activeSite} isActive={true} />
                    </motion.div>
                  </div>
                </div>

                {/* Monitor Stand */}
                <div className="mx-auto w-14 sm:w-24 h-4 sm:h-8 bg-gradient-to-b from-neutral-700 to-neutral-900 border-x border-white/10" />
                <div className="mx-auto w-32 sm:w-52 h-2 sm:h-2.5 rounded-full bg-gradient-to-r from-neutral-800 via-neutral-500 to-neutral-800 shadow-lg" />
              </div>
            </div>
          </div>

          {/* Quick Dot / Step Navigation + Prev/Next for Touch, Tablet & Desktop */}
          <div className="flex items-center justify-center gap-3 mt-5 sm:mt-6">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous website"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/15 disabled:opacity-30 flex items-center justify-center text-white transition-all cursor-pointer"
            >
              <FiChevronLeft size={16} />
            </button>

            <div className="flex items-center justify-center gap-1.5">
              {WEB_EXPERIENCES.map((site, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${site.title}`}
                    className="p-1 cursor-pointer flex items-center justify-center"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive ? 'w-7 bg-white' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.min(WEB_EXPERIENCES.length - 1, prev + 1))}
              disabled={activeIndex === WEB_EXPERIENCES.length - 1}
              aria-label="Next website"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/15 disabled:opacity-30 flex items-center justify-center text-white transition-all cursor-pointer"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
