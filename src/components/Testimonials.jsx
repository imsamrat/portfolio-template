import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "VP of Operations, TechCorp",
        quote: "Alex transformed our chaotic data into clear, actionable insights. The dashboards built saved us 20 hours a week.",
    },
    {
        name: "Michael Chen",
        role: "Product Manager, StartupX",
        quote: "The churn prediction model was a game-changer. We improved retention by 15% in just one quarter thanks to these insights.",
    },
    {
        name: "David Ross",
        role: "Head of Marketing, RetailGlobal",
        quote: "Professional, fast, and incredibly analytical. The ROI analysis helped us reallocate budget effectively.",
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="section-title">
                    <h2>What People <span className="highlight-text">Say</span></h2>
                    <p>Trusted by business leaders to deliver impact.</p>
                </div>

                <div className="grid md:grid-cols-3" style={{ gap: '2rem' }}>
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="card"
                            style={{ textAlign: 'center', position: 'relative' }}
                        >
                            <FaQuoteLeft style={{ fontSize: '2rem', color: 'var(--accent)', opacity: 0.3, margin: '0 auto 1rem auto' }} />
                            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem' }}>"{t.quote}"</p>
                            <h4 style={{ fontWeight: 'bold' }}>{t.name}</h4>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{t.role}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
