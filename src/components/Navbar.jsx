import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaChartBar } from 'react-icons/fa';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Dashboards', href: '#dashboards' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav 
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}
            style={{ 
                position: 'fixed', 
                top: 0, 
                left: 0, 
                right: 0, 
                zIndex: 1000,
                backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                boxShadow: scrolled ? 'var(--shadow)' : 'none',
                padding: scrolled ? '1rem 0' : '1.5rem 0',
                transition: 'all 0.3s ease'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    <FaChartBar className="text-accent" style={{ color: 'var(--accent)' }}/>
                    <span>SamratData</span>
                </a>

                {/* Desktop Menu */}
                <ul className="hidden md:flex" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a 
                                href={link.href} 
                                style={{ 
                                    fontWeight: '500', 
                                    color: 'var(--text-dark)', 
                                    fontSize: '0.95rem'
                                }}
                                className="hover:text-accent"
                                onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-dark)'}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#contact" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>Hire Me</a>
                    </li>
                </ul>

                {/* Mobile Menu Icon */}
                <div className="md:hidden" style={{ cursor: 'pointer', fontSize: '1.5rem', zIndex: 1001 }} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Mobile Menu Overlay */}
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '70%',
                            maxWidth: '300px',
                            backgroundColor: 'white',
                            boxShadow: '-5px 0 15px rgba(0,0,0,0.1)',
                            zIndex: 1000,
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '6rem 2rem 2rem 2rem',
                            height: '100vh'
                        }}
                    >
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a 
                                        href={link.href} 
                                        onClick={() => setIsOpen(false)}
                                        style={{ 
                                            fontWeight: '600', 
                                            color: 'var(--text-dark)', 
                                            fontSize: '1.2rem'
                                        }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href="#contact" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ width: '100%' }}>Hire Me</a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
