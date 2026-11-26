import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import messioraLogo from '../assets/MESSIORA.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/portfolio' },
        { name: 'About Us', path: '/about' },
        { name: 'Careers', path: '/jobs' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-neutral-950/90 backdrop-blur-xl border-b border-neutral-800/80 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center group">
                            <img
                                src={messioraLogo}
                                alt="MESSIORA SOLUTIONS"
                                className="h-12 w-auto object-contain brightness-125 drop-shadow-[0_0_12px_rgba(56,189,248,0.25)] group-hover:scale-105 transition-all duration-300"
                            />
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-2">
                        {links.map(link => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`relative px-4 py-2 text-sm font-bold tracking-wide transition-colors hover:text-white ${location.pathname === link.path ? 'text-white' : 'text-neutral-400'}`}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="navUnderline"
                                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-sky-400 via-blue-400 to-white"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-neutral-300 transition-colors p-2"
                        >
                            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-neutral-900 border-b border-neutral-800 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-2 text-center">
                            {links.map(link => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-4 text-xl font-bold transition-colors ${location.pathname === link.path ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
