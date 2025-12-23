import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/mockData';
import { 
    FaCode, FaChartPie, FaDatabase, FaCogs, 
    FaPython, FaJava, FaGitAlt, FaAws,
    FaFileExcel, FaChartArea, FaSearch, FaSnowflake, FaChartBar
} from 'react-icons/fa';
// Removed Si imports to prevent runtime crashes if icons are missing
import { 
    SiPandas, SiNumpy, SiPostgresql, SiMysql
} from 'react-icons/si';

const categoryIconMap = {
    "Data Analysis": <FaCode />,
    "BI & Visualization": <FaChartPie />,
    "Databases": <FaDatabase />,
    "Engineering": <FaCogs />
};

const getToolIcon = (toolName) => {
    const lower = toolName.toLowerCase();
    
    // Data Analysis
    if (lower.includes('python')) return <FaPython className="text-blue-500" />;
    if (lower.includes('pandas')) return <SiPandas className="text-purple-600" />;
    if (lower.includes('numpy')) return <SiNumpy className="text-blue-400" />;
    if (lower.includes('sql') && lower.includes('postgre')) return <SiPostgresql className="text-blue-400" />;
    if (lower.includes('mysql')) return <SiMysql className="text-blue-600" />;
    if (lower.includes('excel')) return <FaFileExcel className="text-green-600" />;
    if (lower.includes('r') && lower.length < 5) return <span style={{fontWeight: 'bold', color: '#2563eb'}}>R</span>; 

    // BI
    if (lower.includes('power bi')) return <FaChartBar className="text-yellow-500" />;
    if (lower.includes('tableau')) return <FaChartPie className="text-blue-500" />;
    if (lower.includes('looker')) return <FaSearch className="text-red-500" />;
    if (lower.includes('d3')) return <FaCode className="text-orange-500" />;
    
    // DB & Cloud
    if (lower.includes('snowflake')) return <FaSnowflake className="text-blue-300" />;
    if (lower.includes('mongo')) return <FaDatabase className="text-green-500" />;
    if (lower.includes('airflow')) return <FaCogs className="text-teal-500" />;
    if (lower.includes('aws')) return <FaAws className="text-orange-500" />;
    if (lower.includes('git')) return <FaGitAlt className="text-red-500" />;
    if (lower.includes('bigquery')) return <FaDatabase className="text-blue-500" />;
    
    // Default
    return <div style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)'}}></div>;
};

const Skills = () => {
    return (
        <section id="skills" style={{ backgroundColor: 'var(--bg)' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Technical <span className="highlight-text">Proficiency</span></h2>
                    <p>A comprehensive toolkit for end-to-end data solutions.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4" style={{ gap: '1.5rem' }}>
                    {skills.map((category, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="card"
                            style={{ padding: '2rem', height: '100%' }}
                        >
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100" style={{ borderBottom: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '1.5rem', color: 'var(--accent)', padding: '0.75rem', background: '#eff6ff', borderRadius: '0.5rem' }}>
                                    {categoryIconMap[category.category] || <FaCode />}
                                </div>
                                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{category.category}</h3>
                            </div>
                            
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {category.tools.map((tool, tIdx) => (
                                    <li key={tIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text)', fontSize: '0.95rem' }}>
                                        <span style={{ fontSize: '1.2rem', minWidth: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {getToolIcon(tool)}
                                        </span>
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
