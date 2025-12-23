import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="flex flex-col md:flex-row items-center gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ position: 'relative' }}
                    >
                         {/* Placeholder for an image or graphic */}
                         <div style={{ 
                             width: '100%', 
                             height: '400px', 
                             background: 'linear-gradient(to right bottom, var(--accent), var(--primary))', 
                             borderRadius: '1rem',
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             color: 'white',
                             fontSize: '1.2rem',
                             fontWeight: 'bold',
                             boxShadow: 'var(--shadow-lg)'
                         }}>
                            {/* In a real app, this would be a professional photo */}
                            [Your Professional Headshot]
                         </div>
                         <div style={{
                             position: 'absolute',
                             bottom: '-20px',
                             right: '-20px',
                             background: 'white',
                             padding: '1.5rem',
                             borderRadius: '0.5rem',
                             boxShadow: 'var(--shadow)',
                             maxWidth: '200px'
                         }}>
                             <p style={{ fontWeight: 'bold', color: 'var(--accent)', fontSize: '1.2rem' }}>Certified</p>
                             <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Google Data Analytics</p>
                         </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>More Than Just Spreadsheets</h2>
                        <p style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--text)' }}>
                            I bridge the gap between technical data analysis and business strategy. With a background in <span className="font-bold">Business Intelligence</span> and <span className="font-bold">Data Engineering</span>, I don't just extract numbers—I tell the story behind them.
                        </p>
                        <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--text)' }}>
                            My approach focuses on:
                        </p>
                        
                        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            {[
                                { title: 'KPI Tracking', desc: 'Defining metrics that matter.' },
                                { title: 'Automation', desc: 'Eliminating manual reporting.' },
                                { title: 'Optimization', desc: 'Turning insights into profit.' },
                                { title: 'Forecasting', desc: 'Predicting future trends.' }
                            ].map((item, idx) => (
                                <div key={idx} style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '1rem' }}>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
