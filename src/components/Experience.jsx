import React from 'react';
import { experience } from '../data/mockData';

const Experience = () => {
    return (
        <section id="experience" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Professional <span className="highlight-text">Journey</span></h2>
                </div>

                <div style={{ position: 'relative', borderLeft: '2px solid var(--border)', paddingLeft: '2rem', marginLeft: '1rem' }}>
                    {experience.map((job, idx) => (
                        <div key={idx} style={{ marginBottom: '3rem', position: 'relative' }}>
                            <div style={{ 
                                position: 'absolute', 
                                left: '-2.6rem', 
                                top: '0', 
                                width: '1.2rem', 
                                height: '1.2rem', 
                                background: 'var(--accent)', 
                                borderRadius: '50%', 
                                border: '4px solid white' 
                            }}></div>
                            
                            <h3 style={{ fontSize: '1.25rem' }}>{job.role}</h3>
                            <div style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '0.5rem' }}>
                                {job.company} <span style={{ color: 'var(--text-light)', fontWeight: '400' }}> | {job.period}</span>
                            </div>
                            <p style={{ color: 'var(--text-light)', maxWidth: '600px' }}>
                                {job.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
