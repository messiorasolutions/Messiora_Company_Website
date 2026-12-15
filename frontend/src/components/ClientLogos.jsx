import React from 'react';
import { motion } from 'framer-motion';
import SmoothImage from './SmoothImage';

import edugateImg from '../assets/edugateglobal.webp';
import hubnspokeImg from '../assets/hubnspoke.jpg';
import kmartImg from '../assets/kmart.jpg';
import easyautoImg from '../assets/easyauto.webp';
import mahaviharayaImg from '../assets/mahaviharaya.webp';
import sanghaconferenceImg from '../assets/sanghaconference.webp';
import taprobaneImg from '../assets/taprobane.webp';
import skImg from '../assets/sk.webp';

const CLIENT_LOGOS = [
  { name: 'Edugate Global', logo: edugateImg },
  { name: 'Hub & Spoke Cafe', logo: hubnspokeImg },
  { name: 'Coupang Lanka KMART', logo: kmartImg },
  { name: 'EASY AUTO', logo: easyautoImg },
  { name: 'Mahaviharaya Korea', logo: mahaviharayaImg },
  { name: 'Sangha Conference 2027', logo: sanghaconferenceImg },
  { name: 'Taprobane Cuisine', logo: taprobaneImg },
  { name: 'SK Labaphone', logo: skImg },
];

export default function ClientLogos() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="py-14 sm:py-16 relative overflow-hidden bg-[#0a0a0b] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-3">
          <span className="w-5 h-0.5 bg-neutral-400 rounded-full" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-neutral-400">
            Clients &amp; Partners Who Trust Us
          </span>
        </div>
      </div>

      {/* Marquee Container with Left/Right Fade */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-[#0a0a0b] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-[#0a0a0b] to-transparent z-10" />

        <motion.div
          className="flex items-center gap-12 sm:gap-20 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {repeatedLogos.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              title={client.name}
              className="flex items-center justify-center flex-shrink-0 px-2 opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300"
            >
              <SmoothImage
                src={client.logo}
                alt={client.name}
                showPlaceholder={false}
                eager
                className="h-12 sm:h-14 w-auto max-w-[140px] object-contain rounded-lg"
                draggable={false}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
