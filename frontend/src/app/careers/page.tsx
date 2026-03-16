"use client";

import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import styles from './page.module.css';

const jobs: any[] = []; // No open positions currently

export default function CareersPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      <header className={styles.headerBg}>
        <div className="container">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeInUp} 
            className={styles.title}
          >
            Join the KMT Solutions Team
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className={styles.subtitle}
          >
            We're always looking for brilliant minds to help us build the future of software consulting and recruiting.
          </motion.p>
        </div>
      </header>

      <section className={styles.cultureSection}>
        <div className="container">
          <div className="section-title">Our Culture</div>
          <p style={{ textAlign: 'center', color: 'var(--text-gray)', maxWidth: '700px', margin: '-1.5rem auto 3.5rem' }}>
            We believe that our best work comes when our team is happy, healthy, and challenged to grow.
          </p>
          
          <div className={styles.cultureGrid}>
            {[
              { title: 'Continuous Growth', desc: 'Annual learning stipends, dedicated hack days, and mentorship.' },
              { title: 'Flexible Work', desc: 'Work from anywhere options and flexible scheduling to fit your life.' },
              { title: 'Health & Wellness', desc: 'Comprehensive medical coverage, mental health days, and gym stipends.' },
              { title: 'Inclusive Environment', desc: 'We celebrate diverse perspectives and strive to build an inclusive workplace.' }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className={styles.cultureCard}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
              >
                <h3 style={{ color: 'var(--primary-blue)', marginBottom: '1rem', fontSize: '1.25rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-gray)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.jobsSection}>
        <div className="container">
          <div className="section-title">Open Positions</div>
          
          <div className={styles.jobList}>
            {jobs.length > 0 ? (
              jobs.map((job, index) => (
                <motion.div 
                  key={job.id} 
                  className={styles.jobCard}
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: index * 0.1 } }
                  }}
                >
                  <div className={styles.jobInfo}>
                    <h3>{job.title}</h3>
                    <div className={styles.jobMeta}>
                      <span className={styles.jobTag}>{job.department}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FiBriefcase /> {job.type}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FiMapPin /> {job.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FiClock /> Active</span>
                    </div>
                  </div>
                  
                  <Link href="#apply" className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    Apply Now <FiArrowRight />
                  </Link>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className={styles.noPositions}
                style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-white)', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
              >
                <FiBriefcase style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1.5rem', opacity: 0.5 }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Currently No Open Positions</h3>
                <p style={{ color: 'var(--text-gray)', maxWidth: '500px', margin: '0 auto' }}>
                  We don't have any specific openings at the moment, but we're always looking for talented individuals. Feel free to submit your resume below for future consideration.
                </p>
              </motion.div>
            )}
          </div>
          
          <div id="apply" style={{ marginTop: '5rem', padding: '3rem', background: 'var(--bg-light)', borderRadius: '16px' }}>
             <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-blue)' }}>Don't see a fit?</h2>
             <p style={{ textAlign: 'center', color: 'var(--text-gray)', marginBottom: '2rem' }}>
                Send us your resume anyway! We are always eager to meet talented folks.
             </p>
             <form style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Full Name" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} />
                <input type="email" placeholder="Email Address" required style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} />
                <textarea placeholder="Tell us about yourself..." rows={4} style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', resize: 'none' }}></textarea>
                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit Application</button>
             </form>
          </div>
        </div>
      </section>
    </>
  );
}
