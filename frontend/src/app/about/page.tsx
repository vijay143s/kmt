"use client";

import { motion } from 'framer-motion';
import { FiUsers, FiTarget, FiTrendingUp, FiShield } from 'react-icons/fi';
import styles from './page.module.css';

const values = [
  { icon: <FiUsers />, title: 'Cultural Diversity', desc: 'We value cultural diversity and nourish individual growth and professional development.' },
  { icon: <FiTarget />, title: 'Disciplined Management', desc: 'Our disciplined management techniques ensure projects are delivered on time and within scope.' },
  { icon: <FiTrendingUp />, title: 'Competitive Advantage', desc: 'We provide cutting-edge solutions that deliver competitive advantage to our valued clients.' },
  { icon: <FiShield />, title: 'Proactive Research', desc: 'Committed to proactive R&D of industry-leading IT solutions to improve business processes.' },
];

export default function AboutPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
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
            About KMT Solutions
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className={styles.subtitle}
          >
            Global leader in software product technology and staffing solutions.
          </motion.p>
        </div>
      </header>

      <section className={styles.aboutContent}>
        <div className="container">
          <div className={styles.grid}>
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className={styles.content}
            >
              <h2>Empowering Businesses Globally</h2>
              <p>
                KMT Solutions is a global company specializing in software product and technology. We offer customized software product and IT services that help businesses stay at the forefront of their industries.
              </p>
              <p>
                We maintain an open environment where creativity blooms, foster initiatives, and value cultural diversity. Our holistic approach constantly develops ways to enhance value to our clients, ensuring that every solution we provide is robust, scalable, and futuristic.
              </p>
              <p>
                Our mission is to proactively research and develop industry-leading IT Solutions that improve business processes. We nourish individual growth and professional development, building a team that is as dedicated to your success as you are.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
              className={styles.imagePlaceholder} 
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200)' }}
            />
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className="container">
          <div className="section-title" style={{ marginBottom: 0 }}>Our Core Philosophies</div>
          <motion.div 
            className={styles.valuesGrid}
            initial="hidden" whileInView="visible" viewport={{ once: true }} 
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeInUp} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
