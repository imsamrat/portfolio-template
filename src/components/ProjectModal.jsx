import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChartLine, FaLightbulb, FaTools } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(5px)',
                    zIndex: 2000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    overflowX: 'hidden'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    style={{
                        background: 'white',
                        borderRadius: '0.5rem',
                        maxWidth: '800px',
                        width: '100%',
                        maxHeight: '90vh',
                        overflowY: 'auto',
                        position: 'relative',
                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    <button 
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            padding: '0.5rem',
                            borderRadius: '50%',
                            background: '#f1f5f9',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            color: '#64748b'
                        }}
                    >
                        <FaTimes />
                    </button>

                    <div style={{ padding: '2.5rem' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{project.title}</h2>
                        <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontStyle: 'italic' }}>
                            {project.problem}
                        </p>

                        <div className="grid md:grid-cols-2" style={{ gap: '2rem', marginBottom: '2rem' }}>
                            <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
                                <h3 className="flex items-center gap-2" style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>
                                    <FaLightbulb className="text-accent" /> Key Insights
                                </h3>
                                <p style={{ fontSize: '0.95rem' }}>{project.insight}</p>
                                <p style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                                    Analysis revealed significant patterns in user behavior, indicating a direct correlation between engagement time and conversion likelihood.
                                </p>
                            </div>
                            
                            <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '0.5rem' }}>
                                <h3 className="flex items-center gap-2" style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>
                                    <FaChartLine className="text-accent" /> Business Impact
                                </h3>
                                <p style={{ fontSize: '0.95rem' }}>{project.impact}</p>
                                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                    {Object.entries(project.stats).map(([k, v]) => (
                                        <div key={k}>
                                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--accent)' }}>{v}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{k}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 className="flex items-center gap-2" style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>
                                <FaTools className="text-accent" /> Tools & Methodology
                            </h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {project.tech.map(t => (
                                    <span key={t} style={{ background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.85rem' }}>
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                        
                        <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: '0.5rem', textAlign: 'center' }}>
                            <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
                                "This project demonstrated the power of data optimization in a real-world scenario."
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '400px', margin: '0 auto', fontWeight: 'bold' }}>
                                <span>Old Strategy: <span style={{ textDecoration: 'line-through', color: '#ef4444' }}>{project.before}</span></span>
                                <span>New Strategy: <span style={{ color: '#10b981' }}>{project.after}</span></span>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectModal;
