import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          
          <div className={styles.col}>
            <h3 className={styles.brand}>ABC</h3>
            <p className={styles.desc}>
              Advertisement Border Club is the premier network for advertising professionals and companies in Tamil Nadu.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook"><FaFacebook size={20} /></a>
              <a href="#" aria-label="Twitter"><FaTwitter size={20} /></a>
              <a href="#" aria-label="Instagram"><FaInstagram size={20} /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
            </div>
          </div>

          <div className={styles.col}>
            <h4 className={styles.title}>Quick Links</h4>
            <ul className={styles.list}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About ABC</Link></li>
              <li><Link href="/events">Events</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.title}>Members</h4>
            <ul className={styles.list}>
              <li><Link href="/club-members">Club Members</Link></li>
              <li><Link href="/company-members">Company Members</Link></li>
              <li><Link href="/join">Join as Member</Link></li>
              <li><Link href="/join">Join as Company</Link></li>
              <li><Link href="/admin/login">Admin Login</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.title}>Contact Us</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={18} />
                <span>123 Ad Street, Chennai, Tamil Nadu, 600001</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <Mail size={18} />
                <span>contact@abcclub.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Advertisement Border Club. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
