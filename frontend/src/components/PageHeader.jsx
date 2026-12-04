import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  children,
  className = 'mb-12 md:mb-14',
}) {
  return (
    <div className={`text-left ${className}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-semibold tracking-[0.28em] uppercase text-sky-400/90 mb-3 block"
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h1
        initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl sm:text-4xl font-black text-white leading-[1.1] tracking-tight mb-3"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-blue-400">
              {highlight}
            </span>
          </>
        )}
      </motion.h1>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      )}

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
