import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="flex items-center justify-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', position: 'relative', overflow: 'hidden' }}>
            
            {/* Background Abstract Shapes */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '40rem', height: '40rem', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.05)', zIndex: 0 }}></div>
            <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '30rem', height: '30rem', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.08)', zIndex: 0 }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '4rem' }}>
                <div className="flex flex-col items-center text-center">
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span style={{ 
                            textTransform: 'uppercase', 
                            letterSpacing: '2px', 
                            fontSize: '0.9rem', 
                            fontWeight: '600', 
                            color: 'var(--accent)', 
                            marginBottom: '1rem',
                            display: 'block'
                        }}>
                            Portfolio
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}
                    >
                        Turning Raw Data into <br/>
                        <span className="text-accent">Business Intelligence</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        style={{ fontSize: '1.25rem', color: 'var(--text-light)', maxWidth: '700px', marginBottom: '2.5rem' }}
                    >
                        I analyze complex datasets to uncover actionable insights, automate reporting, and drive strategic decision-making for enterprise growth.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex gap-4"
                        style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}
                    >
                        <a href="#dashboards" className="btn btn-primary">
                            View Dashboards <FaArrowRight />
                        </a>
                        <a href="#" className="btn btn-outline">
                            Download Resume <FaDownload />
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="grid md:grid-cols-3 gap-4"
                        style={{ marginTop: '5rem', width: '100%', maxWidth: '900px' }}
                    >
                        {[
                            { label: 'Years Experience', value: '5+' },
                            { label: 'Projects Completed', value: '50+' },
                            { label: 'Revenue Optimized', value: '$2M+' },
                        ].map((stat, index) => (
                            <div key={index} className="card text-center" style={{ padding: '1.5rem' }}>
                                <h3 style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{stat.value}</h3>
                                <p style={{ fontSize: '1rem', color: 'var(--text-light)', fontWeight: '500' }}>{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
