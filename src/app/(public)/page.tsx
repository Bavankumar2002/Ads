import styles from './home.module.css';
import Link from 'next/link';
import { Users, Briefcase, Calendar, BookOpen, Star, Building, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={`${styles.heroContent} animate-fade-in-up`}>
            <div className={styles.badge}>
              <Star size={14} className="mr-2" style={{ marginRight: '6px' }} />
              Tamil Nadu's Premier Network
            </div>
            <h1 className={styles.heroTitle}>
              Connect, Grow, and <br/>
              Lead in <span className={styles.highlight}>Advertising</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Advertisement Border Club (ABC) connects professionals, agencies, and businesses across Tamil Nadu. Gain access to exclusive events, industry insights, and a thriving community.
            </p>
            <div className={styles.heroActions}>
              <Link href="/join" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Join ABC Today <ArrowRight size={18} />
              </Link>
              <Link href="/club-members" className={styles.secondaryBtn}>
                Explore Directory
              </Link>
            </div>
          </div>
          
          <div className={`${styles.heroVisual} animate-fade-in-up animate-delay-200`}>
            <div className={styles.abstractShape1}></div>
            <div className={styles.abstractShape2}></div>
            <div className={styles.heroCardGroup}>
              <div className={`glass-card ${styles.glassCardFloating1}`}>
                <div className={styles.iconBox}>
                  <Users size={24} />
                </div>
                <div>
                  <div className={styles.cardTitle}>500+ Members</div>
                  <div className={styles.cardSubtitle}>Active Professionals</div>
                </div>
              </div>
              
              <div className={`glass-card ${styles.glassCardFloating2}`}>
                <div className={styles.iconBox}>
                  <Building size={24} />
                </div>
                <div>
                  <div className={styles.cardTitle}>Corporate Network</div>
                  <div className={styles.cardSubtitle}>Top Agencies & Brands</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <div className={`${styles.sectionHeader} animate-fade-in-up`}>
            <h2 className="section-title">Why Join ABC?</h2>
            <p className="section-subtitle">
              Discover the benefits of becoming a member of the fastest growing advertising club in the region.
            </p>
          </div>
          
          <div className={styles.featuresGrid}>
            <div className={`${styles.featureCard} animate-fade-in-up animate-delay-100`}>
              <div className={styles.featureIcon}>
                <Users size={28} />
              </div>
              <h3 className={styles.featureTitle}>Exclusive Networking</h3>
              <p className={styles.featureDesc}>
                Connect with top-tier professionals, agencies, and brands. Expand your circle and find your next big opportunity or partnership.
              </p>
            </div>
            
            <div className={`${styles.featureCard} animate-fade-in-up animate-delay-200`}>
              <div className={styles.featureIcon}>
                <Calendar size={28} />
              </div>
              <h3 className={styles.featureTitle}>Industry Events</h3>
              <p className={styles.featureDesc}>
                Get priority access to our regular meetups, award ceremonies, and knowledge-sharing sessions across Tamil Nadu.
              </p>
            </div>
            
            <div className={`${styles.featureCard} animate-fade-in-up animate-delay-300`}>
              <div className={styles.featureIcon}>
                <ShieldCheck size={28} />
              </div>
              <h3 className={styles.featureTitle}>Verified Directory</h3>
              <p className={styles.featureDesc}>
                Be listed in our official directory. Gain visibility among clients looking for verified, trusted advertising professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={`container ${styles.statsContainer}`}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Active Members</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>150+</div>
            <div className={styles.statLabel}>Verified Companies</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>Annual Events</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10+</div>
            <div className={styles.statLabel}>Years of Legacy</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Ready to Elevate Your Career?</h2>
            <p className={styles.ctaDesc}>
              Join the Advertisement Border Club today and unlock a world of networking, learning, and growth opportunities.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/join" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                Become a Member
              </Link>
              <Link href="/contact" className={styles.secondaryBtn} style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
