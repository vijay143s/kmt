"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCode, FiUsers, FiSearch, FiCloud, FiBriefcase, FiHeadphones, FiCheck, FiMessageSquare } from 'react-icons/fi';
import styles from './page.module.css';

const services = [
  {
    icon: <FiCode />,
    title: 'Product Development',
    desc: 'Stay ahead of the competition with our scalable, timely, futuristic software product development solutions.',
    link: '/services#product'
  },
  {
    icon: <FiUsers />,
    title: 'Staffing Services',
    desc: 'KMT Solutions comprehends the fact that finding a skilled IT professional can be difficult and time consuming.',
    link: '/services#staffing'
  },
  {
    icon: <FiSearch />,
    title: 'Strategy Consulting',
    desc: 'A strategy is a plan or carefully considered solution to achieve a specific goal.',
    link: '/services#strategy'
  },
  {
    icon: <FiCloud />,
    title: 'Hybrid Cloud Services',
    desc: 'Hybrid cloud model is different and should evolve to best fit the unique needs of an organization.',
    link: '/services#cloud'
  },
  {
    icon: <FiBriefcase />,
    title: 'Recruitment',
    desc: 'We provide Short-Term Staffing, Contingent Staffing, Contract, Contract to hire and Direct Hire.',
    link: '/services#recruitment'
  },
  {
    icon: <FiHeadphones />,
    title: 'Job Support',
    desc: 'We have an efficient IT team who help you in resolving the issues according to the technical protocols.',
    link: '/services#support'
  }
];

const testimonials = [
  {
    text: "Partnering with KMT Solutions was one of the best decisions we made for our product roadmap. Their team not only understood our vision but delivered a scalable, user-centric platform ahead of schedule. Their ability to translate business needs into functional software is second to none.",
    author: "CTO, Fintech Startup"
  },
  {
    text: "We approached KMT Solutions for software architecture consulting, and they quickly identified critical gaps and provided a clear path forward. Their strategic guidance helped us streamline development, reduce technical debt, and boost performance across the board.",
    author: "VP of Engineering, SaaS Company"
  },
  {
    text: "KMT Solutions has become our go-to partner for technical recruiting. They consistently bring in top-tier engineering talent that matches our company culture and project demands. It feels like they're an extension of our own hiring team.",
    author: "Head of Talent, Enterprise Software Firm"
  }
];

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className={styles.badge}>
              Global Software & Technology Experts
            </motion.div>
            <motion.h1 variants={fadeInUp} className={styles.heroTitle}>
              Software Consulting & Recruiting Excellence
            </motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroDesc}>
              KMT Solutions offers customized software product and IT services. We provide cutting-edge solutions that deliver competitive advantage to our valued clients.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroBtns}>
              <Link href="/contact" className={`btn btn-primary`}>
                Get Consultation
              </Link>
              <Link href="/services" className={`btn ${styles.btnOutlineWhite}`}>
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`section ${styles.benefitsSection}`}>
        <div className="container">
          <div className={styles.benefitsGrid}>
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem', color: '#3b79b9' }}>
                Why Choose KMT Solutions?
              </motion.h2>
              <motion.p variants={fadeInUp} style={{ color: 'var(--text-gray)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                KMT Solutions is a global company specializing in software product and technology. Our disciplined management techniques, domain knowledge and holistic approach constantly develop ways to enhance value to our clients.
              </motion.p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  { title: 'Cutting-Edge Solutions', desc: 'We deliver competitive advantage through technologically advanced products.' },
                  { title: 'Holistic Approach', desc: 'Comprehensive strategies that consider every aspect of your business ecosystem.' },
                  { title: 'Proactive R&D', desc: 'Industry-leading IT solutions that improve business processes and receivables.' }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className={styles.benefitItem}>
                    <div className={styles.benefitIcon}><FiCheck /></div>
                    <div className={styles.benefitContent}>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className={styles.benefitsImg}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              style={{
                background: 'url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1200) center/cover no-repeat',
                boxShadow: '0 25px 50px -12px rgba(59, 121, 185, 0.25)'
              }}
            />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className={`section ${styles.servicesSection}`} style={{ background: '#fffcf0' }}>
        <div className="container">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title">OUR SERVICES</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-gray)', maxWidth: '700px', margin: '-1.5rem auto 3.5rem' }}>
              We offer a wide range of services and products to help businesses improve processes and foster initiatives.
            </p>
          </motion.div>

          <motion.div 
            className={styles.servicesGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.desc}</p>
                <Link href={service.link} className={styles.serviceLink}>
                  Learn more <FiArrowRight />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <h2 className="section-title">Client Testimonials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                style={{ 
                  padding: '2rem', 
                  borderRadius: '16px', 
                  background: '#f8fafc', 
                  border: '1px solid #e2e8f0',
                  position: 'relative'
                }}
              >
                <FiMessageSquare style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '2rem', color: '#ff9c00', opacity: 0.2 }} />
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-gray)', lineHeight: 1.7 }}>"{t.text}"</p>
                <h4 style={{ color: '#3b79b9', fontWeight: 700 }}>{t.author}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className={styles.ctaTitle}>Ready to Scale Your Technology?</motion.h2>
            <motion.p variants={fadeInUp} className={styles.ctaDesc}>
              Partner with KMT Solutions for industry-leading IT solutions and top-tier technical recruiting.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link href="/contact" className={`btn`} style={{ background: 'white', color: '#3b79b9', fontSize: '1.15rem', padding: '1rem 2.5rem' }}>
                Contact Us Today
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
