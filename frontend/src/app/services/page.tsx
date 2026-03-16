"use client";

import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiSearch, FiCloud, FiBriefcase, FiHeadphones, FiCheckCircle } from 'react-icons/fi';
import Link from 'next/link';
import styles from './page.module.css';

const services = [
  {
    id: 'product',
    icon: <FiCode />,
    title: 'Product Development',
    desc: 'Stay ahead of the competition with our scalable, timely, futuristic software product development solutions.',
    features: ['Futuristic Design', 'Scalable Architecture', 'Timely Delivery', 'Cutting-Edge Tech'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'staffing',
    icon: <FiUsers />,
    title: 'Staffing Services',
    desc: 'KMT Solutions comprehends the fact that finding a skilled IT professional can be difficult and time consuming. We bridge the gap.',
    features: ['Skilled Professionals', 'Vetted Talent Pool', 'Quick Onboarding', 'Cultural Fit'],
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'strategy',
    icon: <FiSearch />,
    title: 'Strategy Consulting',
    desc: 'A strategy is a plan or carefully considered solution to achieve a specific goal. We help you map your journey to success.',
    features: ['Strategic Planning', 'Domain Knowledge', 'Business Analysis', 'ROI Optimization'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cloud',
    icon: <FiCloud />,
    title: 'Hybrid Cloud Services',
    desc: 'Hybrid cloud model is different and should evolve to best fit the unique needs of an organization. We architect the perfect mix.',
    features: ['Custom Hybrid Models', 'Cloud Migration', 'Infrastructure Sync', 'Security Compliance'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'recruitment',
    icon: <FiBriefcase />,
    title: 'Recruitment',
    desc: 'We provide Short-Term Staffing, Contingent Staffing, Contract, Contract to hire and Direct Hire options.',
    features: ['Direct Hire', 'Contract-to-Hire', 'Contingent Staffing', 'Global Reach'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'support',
    icon: <FiHeadphones />,
    title: 'Job Support',
    desc: 'We have an efficient IT team who help you in resolving the issues according to the technical protocols.',
    features: ['Technical Issue Resolution', '24/7 Support Desk', 'Expert Mentorship', 'Process Optimization'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  }
];

export default function ServicesPage() {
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
            OUR SERVICES
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className={styles.subtitle}
          >
            Comprehensive software product and IT services delivering competitive advantage to our world-class clients.
          </motion.p>
        </div>
      </header>

      <section className={styles.servicesList}>
        <div className="container">
          <div className={styles.serviceContainer}>
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                className={styles.serviceRow}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
              >
                <div className={styles.serviceContent}>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                  <p className={styles.serviceDesc}>{service.desc}</p>
                  
                  <div className={styles.featuresList}>
                    {service.features.map((feature, i) => (
                      <div key={i} className={styles.feature}>
                        <FiCheckCircle className={styles.featureIcon} /> {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Link href="/contact" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Request Service
                  </Link>
                </div>
                
                <div 
                  className={styles.serviceImage}
                  style={{ backgroundImage: `url(${service.image})` }}
                  aria-label={service.title}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
