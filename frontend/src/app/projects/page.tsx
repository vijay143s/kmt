"use client";

import { motion } from 'framer-motion';
import styles from './page.module.css';

const projects = [
  {
    title: 'Enterprise Resource Planning System',
    desc: 'Developed a custom ERP solution for a global manufacturing firm, unifying HR, inventory, and finance into a single pane of glass.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'FinTech Mobile Application',
    desc: 'A comprehensive wealth management app allowing users to track investments, manage portfolios, and receive AI-driven insights.',
    tech: ['React Native', 'GraphQL', 'AWS Lambda', 'DynamoDB'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Healthcare Patient Portal',
    desc: 'A secure, HIPAA-compliant patient portal for a regional hospital network, enabling tele-health appointments and record access.',
    tech: ['Next.js', 'Python', 'Django', 'Azure'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'E-Commerce Platform Migration',
    desc: 'Successfully migrated a legacy retail platform to a modern headless architecture, resulting in a 40% increase in mobile conversions.',
    tech: ['Vue.js', 'Shopify Plus', 'Node.js', 'Redis'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Cloud Infrastructure Modernization',
    desc: 'Architected and deployed a highly available multi-region cloud infrastructure for an expanding SaaS provider.',
    tech: ['Terraform', 'Kubernetes', 'Docker', 'Google Cloud'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Logistics Tracking Dashboard',
    desc: 'Real-time logistics and fleet management dashboard with deep AI integration to predict shipping delays and optimize routes.',
    tech: ['Angular', 'Spring Boot', 'Kafka', 'PostGIS'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600'
  }
];

export default function ProjectsPage() {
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
            Our Case Studies
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className={styles.subtitle}
          >
            Explore how we've helped forward-thinking companies solve their most complex technical challenges.
          </motion.p>
        </div>
      </header>

      <section className={styles.projectsGrid}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className={styles.projectCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
            >
              <div className={styles.projectImg} style={{ backgroundImage: `url(${project.image})` }} />
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
                <div className={styles.techStack}>
                  {project.tech.map((t, i) => (
                    <span key={i} className={styles.techTag}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
