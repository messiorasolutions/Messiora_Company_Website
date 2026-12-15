import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollParticles from './ScrollParticles';
// Seasonal Christmas overlay — set to false or remove import + <ChristmasSantaOverlay /> after December
import ChristmasSantaOverlay from './seasonal/ChristmasSantaOverlay';

const SHOW_CHRISTMAS_SANTA = true;

const Layout = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <div className="min-h-screen bg-[#0a0a0b] relative overflow-x-clip">
            {/* Full-page 3D scroll-driven particles (only on home for perf) */}
            {isHome && <ScrollParticles />}
            {SHOW_CHRISTMAS_SANTA && <ChristmasSantaOverlay />}
            <Navbar />
            <motion.main
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
                <Outlet />
            </motion.main>
            <Footer />
        </div>
    );
};

export default Layout;
