import Link from 'next/link';
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container`}>
        <div className={styles.grid}>
          {/* Company Info */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              KMT <span className={styles.logoAccent}>Solutions</span>
            </Link>
            <p className={styles.desc}>
              KMT Solutions is a global company specializing in software product and technology. We provide cutting-edge solutions that deliver competitive advantage.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className={styles.socialIcon} aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram"><FiInstagram /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h3 className={styles.title}>Quick Links</h3>
            <div className={styles.linkList}>
              <Link href="/about" className={styles.link}>About Us</Link>
              <Link href="/services" className={styles.link}>Our Services</Link>
              <Link href="/projects" className={styles.link}>Portfolio</Link>
              <Link href="/careers" className={styles.link}>Careers</Link>
              <Link href="/contact" className={styles.link}>Contact</Link>
            </div>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h3 className={styles.title}>Services</h3>
            <div className={styles.linkList}>
              <Link href="/services#product" className={styles.link}>Product Development</Link>
              <Link href="/services#staffing" className={styles.link}>Staffing Services</Link>
              <Link href="/services#strategy" className={styles.link}>Strategy Consulting</Link>
              <Link href="/services#cloud" className={styles.link}>Hybrid Cloud</Link>
              <Link href="/services#recruitment" className={styles.link}>Recruitment</Link>
            </div>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h3 className={styles.title}>Contact Us</h3>
            <div className={styles.linkList}>
              <p className={styles.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiMail /> info@kmtechsolutions.in
              </p>
              <p className={styles.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiPhone /> +91 (800) 123-4567
              </p>
              <p className={styles.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiMapPin /> FNO 401, PNO 6 7 P 8 P,<br/>SRI KRISHNA CHAMBERS, NIZAMPET,<br/>KUKATPALLY, HYDERABAD - 500090
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} KMT Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
