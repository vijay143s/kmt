"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import axios from 'axios';
import styles from './page.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    services: 'Software Development',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // Endpoint to our backend Express API
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', services: 'Software Development', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <>
      <header className={styles.headerBg}>
        <div className="container">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeInUp} 
            className={styles.title}
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className={styles.subtitle}
          >
            Have a project in mind? We'd love to hear about it. Reach out to our team today to start the conversation.
          </motion.p>
        </div>
      </header>

      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            <motion.div 
              className={styles.infoCard}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            >
              <h2 className={styles.infoTitle}>Contact Information</h2>
              
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiMapPin /></div>
                <div className={styles.infoContent}>
                  <h4>Our Tech Centers</h4>
                  <p>FNO 401, PNO 6 7 P 8 P,<br/>SRI KRISHNA CHAMBERS, NIZAMPET,<br/>KUKATPALLY, HYDERABAD - 500090</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiPhone /></div>
                <div className={styles.infoContent}>
                  <h4>Call Us</h4>
                  <p>Inquiries: +91 (800) 123-4567<br/>Support: +91 (800) 987-6543</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiMail /></div>
                <div className={styles.infoContent}>
                  <h4>Email Us</h4>
                  <p>General inquiries: info@kmtechsolutions.in<br/>HR & Recruiting: hire@kmtechsolutions.in</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className={styles.formCard}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.2 }}}}
            >
              <h2 style={{ fontSize: '2rem', color: 'var(--primary-blue)', marginBottom: '2rem' }}>Consultation Request</h2>
              
              {status === 'success' && (
                <div style={{ padding: '1rem', background: '#dcfce7', color: '#166534', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 500 }}>
                  Thank you! KMT Solutions team has received your request. We will contact you shortly.
                </div>
              )}
              
              {status === 'error' && (
                <div style={{ padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 500 }}>
                  Oops! Something went wrong. Please try again or email us directly.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className={styles.formGroup}>
                    <label>Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className={styles.formControl} placeholder="Enter your name" />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className={styles.formControl} placeholder="name@company.com" />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className={styles.formGroup}>
                    <label>Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={styles.formControl} placeholder="+91 ..." />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Interested In *</label>
                    <select name="services" value={formData.services} onChange={handleChange} required className={styles.formControl}>
                      <option value="Product Development">Product Development</option>
                      <option value="Staffing Services">Staffing Services</option>
                      <option value="Strategy Consulting">Strategy Consulting</option>
                      <option value="Hybrid Cloud">Hybrid Cloud</option>
                      <option value="Recruitment">Recruitment</option>
                      <option value="Job Support">Job Support</option>
                    </select>
                  </div>
                </div>
                
                <div className={styles.formGroup}>
                  <label>Your Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required className={styles.formControl} placeholder="How can we help you today?"></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary" disabled={status === 'loading'} style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Mock Map Section */}
      <section className={styles.mapSection}>
        {/* We use an iframe for Google Maps embedding as requested */}
        <iframe 
          src="https://www.google.com/maps?q=SRI+KRISHNA+CHAMBERS+NIZAMPET+KUKATPALLY+HYDERABAD+500090&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
}
