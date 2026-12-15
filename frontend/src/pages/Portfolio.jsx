import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiLayers, FiGrid } from 'react-icons/fi';

import edugateImg from '../assets/edugateglobal.webp';
import hubnspokeImg from '../assets/hubnspoke.jpg';
import kmartImg from '../assets/kmart.jpg';
import easyautoImg from '../assets/easyauto.webp';
import mahaviharayaImg from '../assets/mahaviharaya.webp';
import sanghaconferenceImg from '../assets/sanghaconference.webp';
import taprobaneImg from '../assets/taprobane.webp';
import skImg from '../assets/sk.webp';
import WebShowcase from '../components/WebShowcase';
import MobileShowcase from '../components/MobileShowcase';
import PageHeader from '../components/PageHeader';
import SmoothImage from '../components/SmoothImage';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [subFilter, setSubFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const enrichPortfolioItems = (items) => {
      const hasSeparateWeb = items.some((i) =>
        i.title?.toLowerCase().includes('coupang') && i.title?.toLowerCase().includes('web')
      );
      const hasCoupangHardware = items.some((i) =>
        i.title?.toLowerCase().includes('coupang') && i.title?.toLowerCase().includes('hardware')
      );
      const hasEdugateCrm = items.some((i) =>
        i.title?.toLowerCase().includes('edugate') && i.title?.toLowerCase().includes('crm')
      );
      const result = [];
      items.forEach((item) => {
        const lowerTitle = item.title?.toLowerCase() || '';
        const isCoupang = lowerTitle.includes('coupang') || lowerTitle.includes('kmart');
        const isEdugate = lowerTitle.includes('edugate');

        if (isCoupang && !hasSeparateWeb) {
          result.push({
            ...item,
            title: 'Coupang-KMART POS',
            category: 'Enterprise Solutions & System Integration',
            description: 'Point of Sales (POS) & inventory management system for Coupang Lanka Korean Mart.',
            projectUrl: '#',
            year: '2025',
          });
          result.push({
            ...item,
            _id: `${item._id}-web`,
            title: 'Coupang Lanka Web',
            category: 'Custom Software, Web & Mobile Development',
            description: 'Official e-commerce website for Coupang Lanka Korean Mart.',
            projectUrl: item.projectUrl && item.projectUrl !== '#' ? item.projectUrl : 'https://coupanglanka.com/',
            year: '2025',
          });
          if (!hasCoupangHardware) {
            result.push({
              ...item,
              _id: `${item._id}-hardware`,
              title: 'Coupang-KMART Hardware',
              category: 'Hardware & Technology Solutions',
              description: 'Retail display monitor hardware integration for seamless checkout and store operations at Coupang Lanka Korean Mart.',
              projectUrl: '#',
              year: '2025',
            });
          }
        } else {
          let normalizedItem = item;
          if (lowerTitle.includes('sangha')) {
            normalizedItem = { ...normalizedItem, status: 'completed' };
          }
          if (lowerTitle.includes('easy auto') || lowerTitle.includes('easyauto')) {
            normalizedItem = { ...normalizedItem, year: '2025' };
          }
          result.push(normalizedItem);
          if (isEdugate && !hasEdugateCrm) {
            result.push({
              ...item,
              _id: `${item._id}-crm`,
              title: 'Edugate Global CRM',
              category: 'Business Process Automation',
              description: 'Automated CRM & student application workflow system for Edugate Global.',
              projectUrl: '#',
              year: '2026',
            });
          }
        }
      });
      const hasSkWeb = result.some((i) =>
        i.title?.toLowerCase().includes('sk') && !i.title?.toLowerCase().includes('crm')
      );
      if (!hasSkWeb) {
        result.push({
          _id: 'sk-labaphone',
          title: 'SK Labaphone',
          category: 'Custom Software, Web & Mobile Development',
          description: 'Official e-commerce & mobile device platform for SK Labaphone.',
          imageUrl: skImg,
          projectUrl: 'https://sklabaphone.com/',
          year: '2026',
          status: 'completed',
        });
      }
      const hasSkCrm = result.some((i) =>
        i.title?.toLowerCase().includes('sk') && i.title?.toLowerCase().includes('crm')
      );
      if (!hasSkCrm) {
        result.push({
          _id: 'sk-labaphone-crm',
          title: 'SK Labaphone CRM',
          category: 'Business Process Automation',
          description: 'Automated CRM, customer inquiry & order management workflow system for SK Labaphone.',
          imageUrl: skImg,
          projectUrl: '#',
          year: '2026',
          status: 'completed',
        });
      }
      return result;
    };

    const fetchPortfolio = async () => {
      try {
        const res = await fetch(`${API}/api/portfolio`);
        const data = await res.json();
        if (data.length > 0) setProjects(enrichPortfolioItems(data));
        else setStaticProjects();
      } catch { setStaticProjects(); }
    };

    const setStaticProjects = () => {
      setProjects([
        { _id: 1, title: 'Edugate Global', category: 'Custom Software, Web & Mobile Development', description: 'Educational platform connecting with global study opportunities.', imageUrl: edugateImg, projectUrl: 'https://edugateglobal.com', year: '2024' },
        { _id: 9, title: 'Edugate Global CRM', category: 'Business Process Automation', description: 'Automated CRM & student application workflow system for Edugate Global.', imageUrl: edugateImg, projectUrl: '#', year: '2026' },
        { _id: 2, title: 'Hub & Spoke Cafe', category: 'Custom Software, Web & Mobile Development', description: 'Website for Hub & Spoke Cafe provides menu showcase, online reservations.', imageUrl: hubnspokeImg, projectUrl: 'https://hubnspokecafe.com', year: '2024' },
        { _id: 3, title: 'Coupang-KMART POS', category: 'Enterprise Solutions & System Integration', description: 'Point of Sales (POS) & inventory management system for Coupang Lanka Korean Mart.', imageUrl: kmartImg, projectUrl: '#', year: '2025' },
        { _id: 8, title: 'Coupang Lanka Web', category: 'Custom Software, Web & Mobile Development', description: 'Official e-commerce website for Coupang Lanka Korean Mart.', imageUrl: kmartImg, projectUrl: 'https://coupanglanka.com/', year: '2025' },
        { _id: 10, title: 'Coupang-KMART Hardware', category: 'Hardware & Technology Solutions', description: 'Retail display monitor hardware integration for seamless checkout and store operations at Coupang Lanka Korean Mart.', imageUrl: kmartImg, projectUrl: '#', year: '2025' },
        { _id: 4, title: 'EASY AUTO Application', category: 'Custom Software, Web & Mobile Development', description: 'Vehicle buy and sell mobile application for Easy Auto.', imageUrl: easyautoImg, projectUrl: '#', year: '2025' },
        { _id: 5, title: 'Mahaviharaya Website', category: 'Custom Software, Web & Mobile Development', description: 'Official website for Sri Lanka Mahaviharaya in South Korea.', imageUrl: mahaviharayaImg, projectUrl: 'https://mahaviharayakr.com/', year: '2024' },
        { _id: 6, title: 'Sangha Conference 2027', category: 'Custom Software, Web & Mobile Development', description: 'Official website for International Sangha Conference 2027.', imageUrl: sanghaconferenceImg, projectUrl: 'https://sanghaconference2027.com/', year: '2025', status: 'completed' },
        { _id: 7, title: 'Taprobane Sri Lankan Cuisine', category: 'Custom Software, Web & Mobile Development', description: 'Official website for Taprobane Sri Lankan Cuisine.', imageUrl: taprobaneImg, projectUrl: 'https://taprobanechain.com/', year: '2024' },
        { _id: 11, title: 'SK Labaphone', category: 'Custom Software, Web & Mobile Development', description: 'Official e-commerce & mobile device platform for SK Labaphone.', imageUrl: skImg, projectUrl: 'https://sklabaphone.com/', year: '2026', status: 'completed' },
        { _id: 12, title: 'SK Labaphone CRM', category: 'Business Process Automation', description: 'Automated CRM, customer inquiry & order management workflow system for SK Labaphone.', imageUrl: skImg, projectUrl: '#', year: '2026', status: 'completed' }
      ]);
    };

    fetchPortfolio();
  }, []);

  const categories = [
    { value: 'All', label: 'All' },
    { value: 'Custom Software, Web & Mobile Development', label: 'Web & Mobile' },
    { value: 'Business Process Automation', label: 'Process Automation' },
    { value: 'Enterprise Solutions & System Integration', label: 'Enterprise Systems' },
    { value: 'AI-Integrated Solutions & Intelligent Automation', label: 'AI & Automation' },
    { value: 'Hardware & Technology Solutions', label: 'Hardware Solutions' },
  ];

  const normalizeCategory = (cat = '') => {
    const lower = cat.toLowerCase();
    if (lower.includes('pos') || lower.includes('point of sale') || lower.includes('enterprise')) {
      return 'Enterprise Solutions & System Integration';
    }
    if (lower.includes('process') || lower.includes('bpa')) {
      return 'Business Process Automation';
    }
    if (lower.includes('ai')) {
      return 'AI-Integrated Solutions & Intelligent Automation';
    }
    if (lower.includes('hardware') || lower.includes('embedded')) {
      return 'Hardware & Technology Solutions';
    }
    if (lower.includes('website') || lower.includes('web') || lower.includes('mobile') || lower.includes('app')) {
      return 'Custom Software, Web & Mobile Development';
    }
    return cat;
  };

  const isMobileProject = (project) => {
    const title = (project.title || '').toLowerCase();
    if (title.includes('sk')) return false;
    const text = `${title} ${(project.description || '').toLowerCase()}`;
    return (
      text.includes('mobile app') ||
      text.includes('mobile application') ||
      text.includes('easy auto') ||
      text.includes('easyauto') ||
      text.includes('ios') ||
      text.includes('android')
    );
  };

  const webMobileProjects = projects.filter(
    (p) => normalizeCategory(p.category) === 'Custom Software, Web & Mobile Development'
  );

  const allProjects = (() => {
    const seen = new Set();
    const combined = [];
    projects.forEach((p) => {
      const lower = (p.title || '').toLowerCase();
      if (lower.includes('sk')) {
        if (seen.has('sk')) return;
        seen.add('sk');
        const webItem = projects.find(
          (x) => x.title?.toLowerCase().includes('sk') && !x.title?.toLowerCase().includes('crm')
        ) || p;
        combined.push({
          ...webItem,
          _id: 'all-sk',
          title: 'SK Labaphone',
          description: 'Official e-commerce web platform & automated CRM system for SK Labaphone.',
        });
      } else if (lower.includes('edugate')) {
        if (seen.has('edugate')) return;
        seen.add('edugate');
        const webItem = projects.find(
          (x) => x.title?.toLowerCase().includes('edugate') && !x.title?.toLowerCase().includes('crm')
        ) || p;
        combined.push({
          ...webItem,
          _id: 'all-edugate',
          title: 'Edugate Global',
          description: 'Global education web platform & automated CRM workflow system for Edugate Global.',
        });
      } else if (lower.includes('coupang') || lower.includes('kmart')) {
        if (seen.has('coupang')) return;
        seen.add('coupang');
        const webItem = projects.find(
          (x) => x.title?.toLowerCase().includes('coupang') && x.title?.toLowerCase().includes('web')
        ) || p;
        combined.push({
          ...webItem,
          _id: 'all-coupang',
          title: 'Coupang-KMART',
          description: 'Complete Web, POS & retail hardware infrastructure for Coupang Lanka Korean Mart.',
          projectUrl: 'https://coupanglanka.com/',
          year: '2025',
        });
      } else {
        combined.push(p);
      }
    });
    return combined;
  })();

  const getProjectOrder = (title = '') => {
    const t = title.toLowerCase();
    if (t.includes('sk')) return 1;
    if (t.includes('coupang') || t.includes('kmart')) return 2;
    if (t.includes('edugate')) return 3;
    if (t.includes('easy auto') || t.includes('easyauto')) return 4;
    if (t.includes('taprobane')) return 5;
    if (t.includes('mahaviharaya')) return 6;
    if (t.includes('sangha')) return 7;
    return 8;
  };

  const sortByUserOrder = (list) => [...list].sort((a, b) => getProjectOrder(a.title) - getProjectOrder(b.title));

  const filteredProjects = (() => {
    if (filter === 'All') return sortByUserOrder(allProjects);
    const base = projects.filter((p) => normalizeCategory(p.category) === filter);
    if (filter === 'Custom Software, Web & Mobile Development') {
      if (subFilter === 'Mobile') return sortByUserOrder(base.filter(isMobileProject));
      if (subFilter === 'Web') return sortByUserOrder(base.filter((p) => !isMobileProject(p)));
    }
    return sortByUserOrder(base);
  })();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="pt-24 sm:pt-28 pb-12 w-full bg-neutral-950 text-white min-h-screen relative overflow-x-clip">
      {/* BG */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-sky-500/[0.045] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader
          eyebrow="Selected Work"
          title="Our"
          highlight="Projects"
          description="Showcasing the digital products we've engineered for clients worldwide."
          className="mb-14"
        >
          {/* Responsive Segmented Filter Bar (2-col grid on mobile, 3-col on tablet, single-row on desktop) + Right-Side Sub-Filter */}
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 mt-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:inline-flex lg:flex-nowrap items-center gap-1.5 lg:gap-1 p-1.5 w-full lg:w-auto rounded-2xl bg-neutral-900/90 border border-white/[0.08] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
              {categories.map((cat) => {
                const isActive = filter === cat.value;
                const count = cat.value === 'All'
                  ? allProjects.length
                  : projects.filter((p) => normalizeCategory(p.category) === cat.value).length;
                return (
                  <button
                    key={cat.value}
                    title={cat.value}
                    onClick={() => {
                      setFilter(cat.value);
                      setSubFilter('All');
                    }}
                    className={`relative w-full lg:w-auto px-3 py-2.5 lg:py-2 rounded-xl text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors duration-300 cursor-pointer flex items-center justify-between lg:justify-center gap-1.5 flex-shrink-0 ${
                      isActive
                        ? 'text-neutral-950'
                        : 'text-neutral-400 hover:text-white bg-white/[0.03] lg:bg-transparent'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="portfolioFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-white rounded-xl shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    {count > 0 && (
                      <span
                        className={`relative z-10 text-[10px] font-bold px-1.5 py-0.5 rounded-md transition-colors ${
                          isActive ? 'bg-neutral-900/10 text-neutral-800' : 'bg-white/[0.06] text-neutral-400'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Web & Mobile Sub-Filter (Right Side of Same Row) */}
            <AnimatePresence>
              {filter === 'Custom Software, Web & Mobile Development' && (
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.25 }}
                  className="w-full sm:w-auto flex justify-center sm:justify-start flex-shrink-0"
                >
                  <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-neutral-900/80 border border-white/[0.08] backdrop-blur-md">
                    {[
                      { value: 'All', count: webMobileProjects.length },
                      { value: 'Web', count: webMobileProjects.filter((p) => !isMobileProject(p)).length },
                      { value: 'Mobile', count: webMobileProjects.filter(isMobileProject).length },
                    ].map((sub) => {
                      const isSubActive = subFilter === sub.value;
                      return (
                        <button
                          key={sub.value}
                          onClick={() => setSubFilter(sub.value)}
                          className={`relative px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                            isSubActive ? 'text-neutral-950' : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          {isSubActive && (
                            <motion.div
                              layoutId="portfolioSubFilterPill"
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                              className="absolute inset-0 bg-neutral-200 rounded-xl"
                            />
                          )}
                          <span className="relative z-10">{sub.value}</span>
                          <span
                            className={`relative z-10 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                              isSubActive ? 'bg-neutral-900/10 text-neutral-800' : 'bg-white/[0.06] text-neutral-500'
                            }`}
                          >
                            {sub.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </PageHeader>

        {/* Grid */}
        <div
          key={`${filter}-${subFilter}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: index * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              onHoverStart={() => setHoveredId(project._id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative flex flex-col justify-between bg-gradient-to-b from-neutral-900/95 to-[#0b0c0f] border border-white/[0.08] rounded-2xl overflow-hidden hover:border-white/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)] transition-all duration-500 cursor-default"
              whileHover={{ y: -6 }}
            >
                {/* Top spotlight glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 65%)' }}
                />

                <div>
                  {/* Clean Top Meta Bar (No overlapping with logo) */}
                  <div className="relative z-10 px-5 pt-4 pb-2.5 flex items-center justify-between border-b border-white/[0.05]">
                    <span className="text-[11px] font-bold tracking-widest text-neutral-400">
                      {project.year || '2024'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-white/[0.05] text-neutral-300 text-[9px] font-bold uppercase tracking-widest rounded-full border border-white/[0.08]">
                      <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'ongoing' ? 'bg-white animate-pulse' : 'bg-emerald-400'}`} />
                      {project.status === 'ongoing' ? 'In Progress' : 'Completed'}
                    </span>
                  </div>

                  {/* Logo / Visual Showcase Stage */}
                  <div className="relative h-40 mx-4 mt-3.5 rounded-xl bg-[#07080a] border border-white/[0.06] flex items-center justify-center p-5 overflow-hidden">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)]" />
                    <motion.div
                      animate={{ scale: hoveredId === project._id ? 1.07 : 1 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="relative z-10 flex items-center justify-center max-h-28 max-w-full"
                    >
                      <SmoothImage
                        src={project.imageUrl}
                        alt={project.title}
                        showPlaceholder={false}
                        eager={index < 4}
                        className="max-h-28 w-auto max-w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
                      />
                    </motion.div>
                  </div>

                  {/* Title & Description */}
                  <div className="px-5 pt-4 pb-3 relative z-10">
                    <h3 className="text-base font-bold text-white group-hover:text-neutral-100 transition-colors mb-1.5 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Clean Footer Action */}
                <div className="relative z-10 px-5 pb-4 pt-2.5 mt-auto flex items-center justify-between border-t border-white/[0.05]">
                  {project.projectUrl && project.projectUrl !== '#' ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between w-full text-xs font-semibold text-neutral-300 hover:text-white group/link transition-colors"
                    >
                      <span>Visit Live Project</span>
                      <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white group-hover/link:bg-white group-hover/link:text-neutral-950 transition-all">
                        <FiExternalLink size={14} />
                      </span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center justify-between w-full text-xs font-medium text-neutral-500">
                      <span>Private Client System</span>
                      <span className="w-2 h-2 rounded-full bg-neutral-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-gray-500 border border-neutral-800 rounded-3xl"
          >
            <FiLayers size={40} className="mx-auto mb-4 opacity-20" />
            <p className="text-xl font-medium">No projects found in this category.</p>
          </motion.div>
        )}

        {/* Interactive Desktop Web Experiences Showcase */}
        {(filter === 'All' || (filter === 'Custom Software, Web & Mobile Development' && subFilter !== 'Mobile')) && (
          <WebShowcase />
        )}

        {/* Interactive Mobile Experiences Showcase (after Web section) */}
        {(filter === 'All' || (filter === 'Custom Software, Web & Mobile Development' && subFilter !== 'Web')) && (
          <MobileShowcase />
        )}
      </div>
    </div>
  );
};

export default Portfolio;
