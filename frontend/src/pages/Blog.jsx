import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiArrowRight } from 'react-icons/fi';
import PageHeader from '../components/PageHeader';

const Blog = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

        const fetchPosts = async () => {
            try {
                const res = await fetch(`${API}/api/blog`);
                const data = await res.json();
                if (data.length > 0) setPosts(data);
                else setStaticPosts();
            } catch (err) {
                setStaticPosts();
            }
        };

        const setStaticPosts = () => {
            setPosts([
                { _id: 1, title: 'The Future of AI in Enterprise', content: 'Explore how artificial intelligence is transforming traditional systems into intelligent, scalable, and automated enterprise solutions. Learn how AI improves efficiency, decision-making, and business growth.', category: 'AI', createdAt: new Date().toISOString() },

            ]);
        };

        fetchPosts();
    }, []);

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="pt-28 pb-24 w-full bg-[#0a0a0b] text-white min-h-screen relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-white/[0.04] rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <PageHeader
                    eyebrow="Insights"
                    title="Latest"
                    highlight="Insights"
                    description="Deep dives into technology, engineering leadership, and architectural patterns."
                />

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {posts.map((post) => (
                        <motion.div
                            key={post._id}
                            variants={fadeInUp}
                            whileHover={{ y: -5 }}
                            className="bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col h-full hover:border-white/30 transition-all duration-300 group"
                        >
                            <div className="flex flex-wrap justify-between items-center gap-2 border-b border-neutral-800 pb-4 sm:pb-5 mb-4 sm:mb-5">
                                <span className="px-4 py-1.5 bg-white/10 text-white text-xs font-bold tracking-wider uppercase rounded-full border border-white/20">
                                    {post.category}
                                </span>
                                <span className="text-gray-500 text-sm flex items-center gap-2 font-medium">
                                    <FiCalendar className="text-gray-400" />
                                    {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-neutral-200 transition-colors leading-tight">{post.title}</h3>
                            <p className="text-gray-400 flex-grow mb-8 leading-relaxed">{post.content}</p>

                            <div className="flex justify-end items-center pt-5 border-t border-neutral-800">
                                <button className="text-white font-bold flex items-center group/btn hover:text-neutral-300 transition-colors">
                                    Read Post <FiArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Blog;
