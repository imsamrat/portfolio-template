import React, { useState, useRef } from 'react';
import { FaLinkedin, FaEnvelope, FaGithub, FaSpinner } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';

const Contact = () => {
    const form = useRef();
    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        // NOTE TO USER: You need to replace these with your actual IDs from EmailJS
        // 1. Service ID: e.g., 'service_xyz'
        // 2. Template ID: e.g., 'template_abc'
        // 3. Public Key: e.g., 'user_123'
        
        const serviceId = 'service_gxg8ga6';     // REPLACE THIS
        const templateId = 'template_3ygxsll';   // REPLACE THIS
        const publicKey = 'QJH7oFZKz-6xBeABt';     // REPLACE THIS

        // Check if user has updated keys
        // Check if user has updated keys
        // Validation removed as keys are configured

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then((result) => {
                setLoading(false);
                toast.success('Message sent successfully!');
                form.current.reset();
            }, (error) => {
                setLoading(false);
                toast.error('Failed to send message. Please try again.');
                console.error('EmailJS Error:', error);
            });
    };

    return (
        <section id="contact" style={{ background: 'var(--primary)', color: 'white' }}>
            <div className="container">
                <div className="grid md:grid-cols-2 gap-4" style={{ gap: '4rem', alignItems: 'center' }}>
                    
                    <div>
                        <h2 style={{ fontSize: '3rem', color: 'white', marginBottom: '1.5rem' }}>Let's Talk Data</h2>
                        <p style={{ opacity: 0.8, marginBottom: '2rem', fontSize: '1.2rem' }}>
                            Ready to transform your business with data-driven insights? I'm available for full-time roles and freelance consulting.
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <a href="mailto:imsamrat24@gmail.com" className="flex items-center gap-4 hover:text-accent">
                                <FaEnvelope size={24} /> <span>imsamrat24@gmail.com</span>
                            </a>
                            <a href="#" className="flex items-center gap-4 hover:text-accent">
                                <FaLinkedin size={24} /> <span>linkedin.com/in/ims4mrat</span>
                            </a>
                            <a href="#" className="flex items-center gap-4 hover:text-accent">
                                <FaGithub size={24} /> <span>github.com/imsamrat</span>
                            </a>
                        </div>
                    </div>

                    <form ref={form} onSubmit={sendEmail} className="card" style={{ background: 'white', color: 'var(--text)' }}>
                        <h3 className="mb-4">Send a Message</h3>
                        <div className="flex flex-col gap-4">
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>Name</label>
                                <input name="user_name" type="text" required style={{ width: '100%', padding: '0.75rem', borderRadius: '0.25rem', border: '1px solid var(--border)' }} placeholder="John Doe" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>Email</label>
                                <input name="user_email" type="email" required style={{ width: '100%', padding: '0.75rem', borderRadius: '0.25rem', border: '1px solid var(--border)' }} placeholder="john@company.com" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>Message</label>
                                <textarea name="message" required rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.25rem', border: '1px solid var(--border)' }} placeholder="How can I help you?"></textarea>
                            </div>
                            <button disabled={loading} className="btn btn-primary" style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <FaSpinner className="animate-spin" /> Sending...
                                    </span>
                                ) : 'Send Message'}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
            
            <div className="text-center" style={{ marginTop: '4rem', opacity: 0.5, fontSize: '0.9rem' }}>
                &copy; 2025 SamratData. All rights reserved. Built with React & Chart.js.
            </div>
        </section>
    );
};

export default Contact;
