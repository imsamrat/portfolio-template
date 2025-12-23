import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/mockData';
import { FaArrowRight, FaChartLine } from 'react-icons/fa';
import ProjectModal from './ProjectModal';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" style={{ backgroundColor: 'var(--bg)' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Case <span className="highlight-text">Studies</span></h2>
                    <p>Real-world problems solved with data-driven strategies.</p>
                </div>

                <div className="grid gap-4">
                    {projects.map((project, idx) => (
                        <motion.div 
                            key={project.id}
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }} // Mobile first
                        >
                            <div className="md:flex" style={{ flexDirection: 'row' }}>
                                {/* Content Side */}
                                <div style={{ padding: '2.5rem', flex: '1.5' }}>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{project.title}</h3>
                                        <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: '600' }}>CASE STUDY</span>
                                    </div>
                                    
                                    <p className="mb-4 text-light" style={{ fontStyle: 'italic', borderLeft: '3px solid var(--accent)', paddingLeft: '1rem' }}>
                                        "{project.problem}"
                                    </p>

                                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                                        <div>
                                            <h4 className="text-sm font-bold text-light uppercase mb-2">My Approach</h4>
                                            <p className="text-sm">{project.impact}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-light uppercase mb-2">Key Insight</h4>
                                            <p className="text-sm">{project.insight}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                                        {project.tech.map(t => (
                                            <span key={t} style={{ background: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4">
                                         <button 
                                            className="btn btn-outline" 
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                                            onClick={() => setSelectedProject(project)}
                                        >
                                            Read Full Analysis
                                        </button>
                                    </div>
                                </div>

                                {/* Results Side (Dark) */}
                                <div style={{ flex: '1', background: 'var(--primary)', color: 'white', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <h4 style={{ color: 'var(--accent)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FaChartLine /> Verified Impact
                                    </h4>
                                    
                                    <div className="grid gap-4">
                                        {Object.entries(project.stats).map(([label, value]) => (
                                            <div key={label}>
                                                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', lineHeight: '1' }}>{value}</div>
                                                <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>{label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span style={{ opacity: 0.6 }}>Before</span>
                                            <span style={{ opacity: 0.6 }}>After</span>
                                        </div>
                                        <div className="flex justify-between font-bold">
                                            <span>{project.before}</span>
                                            <span style={{ color: 'var(--accent)' }}>{project.after}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {selectedProject && (
                    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                )}
            </div>
        </section>
    );
};

export default Projects;
