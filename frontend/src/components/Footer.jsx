import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiFacebook, FiInstagram } from 'react-icons/fi';
import { FaTiktok } from 'react-icons/fa';
import messioraLogo from '../assets/MESSIORA.png';

const SOCIAL_LINKS = [
  { href: 'https://www.linkedin.com/company/messiora', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'https://github.com/messiorasolutions', icon: FiGithub, label: 'GitHub' },
  { href: 'https://www.facebook.com/share/18qHe5whbs/?mibextid=wwXIfr', icon: FiFacebook, label: 'Facebook' },
  { href: 'https://www.instagram.com/messiorasolutions?igsh=ZThrNTQ2Y2J4ZTB4', icon: FiInstagram, label: 'Instagram' },
  { href: 'https://www.tiktok.com/@messiora.solution?_r=1&_t=ZS-99MftO5DpKy', icon: FaTiktok, label: 'TikTok' },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#07080a] border-t border-white/[0.08] pt-12 sm:pt-16 pb-8 sm:pb-10 overflow-hidden">
      {/* Subtle Top Gradient Accent Line */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-2xl h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.05), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12"
        >
          {/* Brand & Socials */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lg:col-span-3 space-y-5"
          >
            <Link to="/" className="inline-block group">
              <img
                src={messioraLogo}
                alt="MESSIORA SOLUTIONS"
                className="h-14 w-auto object-contain brightness-125 drop-shadow-[0_0_12px_rgba(56,189,248,0.22)] group-hover:scale-105 transition-all duration-300"
              />
            </Link>

            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Building intelligent digital systems, industrial automation, and scalable enterprise software across Sri Lanka and South Korea.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-300 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lg:col-span-3"
          >
            <h4 className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky-400/90 mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-[13px] text-neutral-400">
              <li><Link to="/services" className="hover:text-white transition-colors">AI &amp; Intelligent Automation</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Industrial Automation &amp; Control</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Software, Web &amp; Mobile</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Business Process Automation</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Enterprise &amp; System Integration</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Hardware &amp; Technology</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Digital Transformation &amp; IT</Link></li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lg:col-span-2"
          >
            <h4 className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky-400/90 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/jobs" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lg:col-span-4"
          >
            <h4 className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky-400/90 mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-sky-400/85 flex-shrink-0 mt-1" size={15} />
                <div className="leading-snug">
                  <span className="font-semibold text-neutral-300 text-[10px] uppercase tracking-wider block mb-0.5">
                    Sri Lanka
                  </span>
                  <span>558 High Level Rd, Pannipitiya, Sri Lanka</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="text-sky-400/85 flex-shrink-0 mt-1" size={15} />
                <div className="leading-snug">
                  <span className="font-semibold text-neutral-300 text-[10px] uppercase tracking-wider block mb-0.5">
                    South Korea
                  </span>
                  <span>501, 22-8, Dongbuk-ro 53-gil, Buk-gu, Daegu</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-sky-400/85 flex-shrink-0" size={15} />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <a href="tel:+821048320845" className="hover:text-white transition-colors">
                    +82 10 4832 0845
                  </a>
                  <span className="text-neutral-500">/</span>
                  <a href="tel:+94778602219" className="hover:text-white transition-colors">
                    +94 77 860 2219
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-sky-400/85 flex-shrink-0" size={15} />
                <a
                  href="mailto:messiorasolutions@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  messiorasolutions@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/[0.07] pt-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} MESSIORA GLOBAL. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
