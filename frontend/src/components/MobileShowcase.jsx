import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

import easyautoImg from '../assets/easyauto.webp';
import SmoothImage from './SmoothImage';

function MobileScreenCard() {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 pt-14 pb-8 select-none bg-gradient-to-b from-[#1649cc] via-[#0e3291] to-[#07184a] text-white overflow-hidden">
      {/* Subtle Ambient Light Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-[60px]"
        style={{ background: 'radial-gradient(circle, rgba(125,211,252,0.28), transparent 70%)' }}
      />

      {/* Centered EASYAUTO Logo */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <SmoothImage
          src={easyautoImg}
          alt="EASY AUTO"
          showPlaceholder={false}
          eager
          className="w-36 h-auto object-contain brightness-0 invert drop-shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          draggable={false}
        />
      </div>

      {/* Bottom Continue Button */}
      <div className="relative z-10 w-full">
        <div className="w-full py-3 px-5 rounded-full bg-white text-[#0b2770] font-bold text-xs flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(0,0,0,0.3)]">
          <span>Continue</span>
          <FiArrowRight size={13} />
        </div>
      </div>
    </div>
  );
}

export default function MobileShowcase() {
  return (
    <section className="relative pt-6 pb-10 sm:pt-8 sm:pb-12 border-t border-white/[0.06] overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-8 px-4">
        <h2
          className="text-2xl sm:text-5xl font-black tracking-tight text-white uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Mobile <span className="text-neutral-400">Experiences</span>
        </h2>
        <p className="text-neutral-400 text-xs sm:text-sm mt-2 max-w-md mx-auto">
          Native mobile applications engineered for speed, reliability, and everyday usability.
        </p>
      </div>

      {/* Centered iPhone Mockup */}
      <div className="relative max-w-4xl mx-auto px-4 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 w-[250px] max-w-[82vw] sm:w-[280px] h-[460px] sm:h-[505px] rounded-[42px] bg-gradient-to-b from-neutral-600 via-neutral-800 to-neutral-900 p-[7px] shadow-[0_30px_90px_rgba(0,0,0,0.9)] border border-white/20"
        >
          <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-neutral-950 border border-black">
            {/* Dynamic Island */}
            <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-20 h-5 rounded-full bg-black border border-white/10 flex items-center justify-end px-2">
              <span className="w-2 h-2 rounded-full bg-neutral-800" />
            </div>

            {/* EASY AUTO Screen */}
            <MobileScreenCard />

            {/* Bottom Home Indicator */}
            <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 z-30 w-24 h-1 rounded-full bg-neutral-400/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
