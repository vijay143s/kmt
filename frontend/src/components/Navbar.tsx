"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : 'glass-panel'}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <img src="/images/kmtlogo.png" alt="KMT Solutions" style={{ height: '40px', width: 'auto' }} />
          KMT <span className={styles.logoAccent}>Solutions</span>
        </Link>

        {/* Desktop Menu */}
        <div className={styles.navLinks}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              className={styles.navLink}
              style={{ color: pathname === link.path ? '#ff9c00' : '' }}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu Content (Simplified for now) */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, 
          background: 'var(--bg-white)', padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          zIndex: 999
        }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              style={{ padding: '0.5rem', fontWeight: 500, color: 'var(--text-dark)' }}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
