"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About ABC', path: '/#about' },
    { name: 'Club Members', path: '/#club-members' },
    { name: 'Company Members', path: '/#company-members' },
    { name: 'Events', path: '/#events' },
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <header className={`${styles.header} glass-card`}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoAbc}>ABC</span>
          <span className={styles.logoText}>Advertisement Border Club</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link key={link.path} href={link.path} className={styles.navLink}>
              {link.name}
            </Link>
          ))}
          <Link href="/join" className="btn-primary">Join ABC</Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className={styles.mobileNav}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path} 
              className={styles.mobileNavLink}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/join" className="btn-primary" style={{ width: '100%', textAlign: 'center', marginTop: '1rem' }}>
            Join ABC
          </Link>
        </div>
      )}
    </header>
  );
}
