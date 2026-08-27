"use client";

import { useState } from 'react';
import styles from './home.module.css';
import Link from 'next/link';
import { 
  Users, Briefcase, Calendar, BookOpen, Star, Building, ArrowRight, ShieldCheck,
  Target, Eye, Award, Sparkles, MapPin, Mail, Phone, ExternalLink, Image as ImageIcon,
  CheckCircle2, ChevronRight, Filter, Search, Clock, Camera, X
} from 'lucide-react';

export default function Home() {
  // State for interactive filters & gallery modal
  const [activeMemberCategory, setActiveMemberCategory] = useState('All');
  const [activeCompanyCategory, setActiveCompanyCategory] = useState('All');
  const [activeEventCategory, setActiveEventCategory] = useState('All');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('All');
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<any>(null);

  // Mock Data for Club Members
  const clubMembersData = [
    {
      id: 1,
      name: 'K. Rajavelu',
      designation: 'President & Founder',
      company_name: 'Apex Advertising Agency',
      category: 'Executive Board',
      email: 'rajavelu@apexads.com',
      phone: '+91 98400 12345',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      name: 'S. Meenakshi',
      designation: 'Creative Director',
      company_name: 'Spectrum Media & Design',
      category: 'Creative Directors',
      email: 'meenakshi@spectrum.in',
      phone: '+91 98411 23456',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      name: 'Arun Kumar',
      designation: 'Chief Marketing Officer',
      company_name: 'Vanguard Digital Solutions',
      category: 'Digital Strategists',
      email: 'arun@vanguard.com',
      phone: '+91 98422 34567',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      name: 'P. Soundararajan',
      designation: 'Head of Media Buying',
      company_name: 'Southern Broadcast Network',
      category: 'Media Buyers',
      email: 'soundar@southernbc.in',
      phone: '+91 98433 45678',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      name: 'Divya Nambiar',
      designation: 'Vice President - Growth',
      company_name: 'PixelCraft Communications',
      category: 'Executive Board',
      email: 'divya@pixelcraft.org',
      phone: '+91 98444 56789',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 6,
      name: 'M. Karthik',
      designation: 'Lead Brand Strategist',
      company_name: 'Nexus Brand Partners',
      category: 'Digital Strategists',
      email: 'karthik@nexusbrand.com',
      phone: '+91 98455 67890',
      linkedin: 'https://linkedin.com',
      photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80',
    },
  ];

  // Mock Data for Company Members
  const companyMembersData = [
    {
      id: 1,
      name: 'Apex Advertising Agency',
      industry: 'Advertising Agency',
      location: 'Chennai, TN',
      website: 'https://apexads.com',
      desc: 'Full-service advertising agency specializing in print, outdoor billboards, and digital campaign execution across South India.',
      initials: 'AAA',
    },
    {
      id: 2,
      name: 'Spectrum Media & Design',
      industry: 'Creative & Branding',
      location: 'Coimbatore, TN',
      website: 'https://spectrum.in',
      desc: 'Boutique creative studio delivering compelling brand identities, package designs, and multi-channel marketing campaigns.',
      initials: 'SMD',
    },
    {
      id: 3,
      name: 'Southern Outdoor Media',
      industry: 'Print & OOH',
      location: 'Madurai, TN',
      website: 'https://southernoutdoor.com',
      desc: 'Largest provider of digital hoardings, transit ads, and out-of-home advertising displays in Southern Tamil Nadu.',
      initials: 'SOM',
    },
    {
      id: 4,
      name: 'Vanguard Digital Solutions',
      industry: 'Digital Media',
      location: 'Chennai, TN',
      website: 'https://vanguard.com',
      desc: 'Performance marketing agency focusing on programmatic ads, SEO, social media management, and data-driven ROI.',
      initials: 'VDS',
    },
    {
      id: 5,
      name: 'Tamizh PR & Communications',
      industry: 'PR & Communications',
      location: 'Trichy, TN',
      website: 'https://tamizhpr.in',
      desc: 'Strategic public relations firm managing corporate reputation, crisis communication, and press relations.',
      initials: 'TPR',
    },
    {
      id: 6,
      name: 'PixelCraft Communications',
      industry: 'Advertising Agency',
      location: 'Salem, TN',
      website: 'https://pixelcraft.org',
      desc: 'Innovative ad tech house crafting interactive digital billboards and AI-augmented campaign creative strategies.',
      initials: 'PCC',
    },
  ];

  // Mock Data for Events
  const eventsData = [
    {
      id: 1,
      title: 'Tamil Nadu Advertising Summit 2026',
      dateMonth: 'SEP',
      dateDay: '24',
      time: '09:30 AM - 05:30 PM',
      location: 'ITC Grand Chola, Chennai',
      category: 'Conferences',
      desc: 'Join 400+ ad pioneers, brand managers, and tech leaders discussing the future of AI in regional media advertising.',
    },
    {
      id: 2,
      title: 'Digital Ad Performance Masterclass',
      dateMonth: 'OCT',
      dateDay: '12',
      time: '02:00 PM - 06:00 PM',
      location: 'Le Meridien, Coimbatore',
      category: 'Workshops',
      desc: 'Hands-on workshop on optimizing ad spend, meta-algorithm mastery, and programmatic programmatic bidding.',
    },
    {
      id: 3,
      title: 'Annual Executive Networking Gala',
      dateMonth: 'NOV',
      dateDay: '05',
      time: '07:00 PM - 10:30 PM',
      location: 'The Gateway Hotel, Madurai',
      category: 'Networking',
      desc: 'An exclusive black-tie networking dinner celebrating key milestones and new strategic alliances across Tamil Nadu.',
    },
    {
      id: 4,
      title: 'OOH & Transit Media Innovation Forum',
      dateMonth: 'DEC',
      dateDay: '18',
      time: '10:00 AM - 04:00 PM',
      location: 'SRM Hotel, Trichy',
      category: 'Conferences',
      desc: 'Exploring smart digital screens, location intelligence, and green billboard solutions for modern smart cities.',
    },
  ];

  // Mock Data for Gallery
  const galleryData = [
    {
      id: 1,
      title: 'ABC Annual Leadership Conclave',
      category: 'Annual Summits',
      url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      title: 'Creative Excellence Awards Night',
      category: 'Award Ceremonies',
      url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      title: 'Regional Ad Agency CEO Meetup',
      category: 'Networking Meetups',
      url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      title: 'Digital Marketing & Strategy Workshop',
      category: 'Workshops',
      url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      title: 'Media Buying & Planning Roundtable',
      category: 'Networking Meetups',
      url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 6,
      title: 'Out of Home Innovators Showcase',
      category: 'Annual Summits',
      url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80',
    },
  ];

  // Filtering Logic
  const filteredClubMembers = activeMemberCategory === 'All' 
    ? clubMembersData 
    : clubMembersData.filter(m => m.category === activeMemberCategory);

  const filteredCompanyMembers = activeCompanyCategory === 'All'
    ? companyMembersData
    : companyMembersData.filter(c => c.industry === activeCompanyCategory);

  const filteredEvents = activeEventCategory === 'All'
    ? eventsData
    : eventsData.filter(e => e.category === activeEventCategory);

  const filteredGallery = activeGalleryCategory === 'All'
    ? galleryData
    : galleryData.filter(g => g.category === activeGalleryCategory);

  return (
    <div className={styles.home}>
      {/* 1. HERO SECTION */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={`${styles.heroContent} animate-fade-in-up`}>
            <div className={styles.badge}>
              <Star size={14} style={{ marginRight: '6px' }} />
              Tamil Nadu's Premier Advertising Network
            </div>
            <h1 className={styles.heroTitle}>
              Connect, Grow, and <br/>
              Lead in <span className={styles.highlight}>Advertising</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Advertisement Border Club (ABC) connects top creative professionals, media buyers, corporate brands, and agencies across Tamil Nadu. Explore our community and events.
            </p>
            <div className={styles.heroActions}>
              <Link href="/join" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Join ABC Today <ArrowRight size={18} />
              </Link>
              <a href="#club-members" className={styles.secondaryBtn}>
                <Users size={18} /> Explore Members
              </a>
              <a href="#events" className={styles.secondaryBtn}>
                <Calendar size={18} /> Upcoming Events
              </a>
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
                  <div className={styles.cardSubtitle}>Active Advertising Pros</div>
                </div>
              </div>
              
              <div className={`glass-card ${styles.glassCardFloating2}`}>
                <div className={styles.iconBox}>
                  <Building size={24} />
                </div>
                <div>
                  <div className={styles.cardTitle}>150+ Corporate</div>
                  <div className={styles.cardSubtitle}>Top Agencies & Brands</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className={`${styles.sectionWrapper} ${styles.aboutSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <BookOpen size={14} style={{ marginRight: '6px' }} />
              About ABC
            </div>
            <h2 className="section-title">Empowering Tamil Nadu's Advertising Industry</h2>
            <p className="section-subtitle">
              Fostering professional excellence, collaboration, and high-impact networking since 2014.
            </p>
          </div>

          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <h3 className={styles.aboutHeading}>
                Building Bridges Between Brands, Agencies & Media Pioneers
              </h3>
              <p className={styles.aboutDescription}>
                The Advertisement Border Club (ABC) stands as the landmark organization uniting advertising agencies, media executives, digital strategists, and corporate marketers across Tamil Nadu.
              </p>
              <p className={styles.aboutDescription}>
                Our mission is to cultivate high-value partnerships, provide verified industry credentials, host transformative educational conclaves, and advocate for ethical growth in the advertising ecosystem.
              </p>
              <div style={{ display: 'flex', gap: '16px', marginTop: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: 'var(--primary)' }}>
                  <CheckCircle2 size={20} /> Verified Directory
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: 'var(--primary)' }}>
                  <CheckCircle2 size={20} /> Executive Mentorship
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: 'var(--primary)' }}>
                  <CheckCircle2 size={20} /> Industry Recognition
                </div>
              </div>
            </div>

            <div className={styles.pillarsGrid}>
              <div className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <Target size={24} />
                </div>
                <h4 className={styles.pillarTitle}>Strategic Networking</h4>
                <p className={styles.pillarDesc}>
                  Connecting regional advertisers with national brand accounts and media space owners.
                </p>
              </div>

              <div className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <Eye size={24} />
                </div>
                <h4 className={styles.pillarTitle}>Industry Visibility</h4>
                <p className={styles.pillarDesc}>
                  Expose your portfolio, agency capabilities, and track record to verified client leads.
                </p>
              </div>

              <div className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <Award size={24} />
                </div>
                <h4 className={styles.pillarTitle}>Excellence & Awards</h4>
                <p className={styles.pillarDesc}>
                  Honoring outstanding creative campaigns, out-of-home innovations, and ad strategists.
                </p>
              </div>

              <div className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <Sparkles size={24} />
                </div>
                <h4 className={styles.pillarTitle}>Knowledge & Skill</h4>
                <p className={styles.pillarDesc}>
                  Quarterly summits on programmatic buying, AI creative tools, and consumer behavior.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS HIGHLIGHT */}
      <section className={styles.stats}>
        <div className={`container ${styles.statsContainer}`}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Active Club Members</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>150+</div>
            <div className={styles.statLabel}>Corporate Agencies & Brands</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>Annual Events & Conclaves</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10+</div>
            <div className={styles.statLabel}>Years of Regional Leadership</div>
          </div>
        </div>
      </section>

      {/* 3. CLUB MEMBER SECTION */}
      <section id="club-members" className={`${styles.sectionWrapper} ${styles.clubMembersSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <Users size={14} style={{ marginRight: '6px' }} />
              Directory
            </div>
            <h2 className="section-title">Club Members</h2>
            <p className="section-subtitle">
              Meet our distinguished advertising leaders, creative heads, and media planners across Tamil Nadu.
            </p>
          </div>

          {/* Member Category Filter Tabs */}
          <div className={styles.filterBar}>
            {['All', 'Executive Board', 'Creative Directors', 'Media Buyers', 'Digital Strategists'].map((cat) => (
              <button
                key={cat}
                className={`${styles.filterTab} ${activeMemberCategory === cat ? styles.filterTabActive : ''}`}
                onClick={() => setActiveMemberCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Member Cards Grid */}
          <div className={styles.memberGrid}>
            {filteredClubMembers.map((member) => (
              <div key={member.id} className={styles.memberCard}>
                {member.photo ? (
                  <img src={member.photo} alt={member.name} className={styles.memberAvatar} />
                ) : (
                  <div className={styles.avatarFallback}>{member.name.charAt(0)}</div>
                )}
                <h3 className={styles.memberName}>{member.name}</h3>
                <div className={styles.memberRole}>{member.designation}</div>
                <div className={styles.memberCompany}>{member.company_name}</div>
                <span className={styles.categoryTag}>{member.category}</span>
                
                <div className={styles.memberActions}>
                  {member.email && (
                    <a href={`mailto:${member.email}`} className={styles.socialIconBtn} title="Send Email">
                      <Mail size={16} />
                    </a>
                  )}
                  {member.phone && (
                    <a href={`tel:${member.phone}`} className={styles.socialIconBtn} title="Call Member">
                      <Phone size={16} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noreferrer" className={styles.socialIconBtn} title="LinkedIn Profile">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionFooterCta}>
            <Link href="/club-members" className="btn-primary">
              View Full Member Directory <ChevronRight size={18} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. COMPANY MEMBER SECTION */}
      <section id="company-members" className={`${styles.sectionWrapper} ${styles.companyMembersSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <Building size={14} style={{ marginRight: '6px' }} />
              Corporate Network
            </div>
            <h2 className="section-title">Company Members</h2>
            <p className="section-subtitle">
              Prominent advertising agencies, media houses, PR firms, and brand powerhouses in our network.
            </p>
          </div>

          {/* Company Industry Filter Tabs */}
          <div className={styles.filterBar}>
            {['All', 'Advertising Agency', 'Creative & Branding', 'Print & OOH', 'Digital Media', 'PR & Communications'].map((ind) => (
              <button
                key={ind}
                className={`${styles.filterTab} ${activeCompanyCategory === ind ? styles.filterTabActive : ''}`}
                onClick={() => setActiveCompanyCategory(ind)}
              >
                {ind}
              </button>
            ))}
          </div>

          {/* Company Cards Grid */}
          <div className={styles.companyGrid}>
            {filteredCompanyMembers.map((comp) => (
              <div key={comp.id} className={styles.companyCard}>
                <div className={styles.companyHeader}>
                  <div className={styles.companyLogoBox}>{comp.initials}</div>
                  <div>
                    <h3 className={styles.companyTitle}>{comp.name}</h3>
                    <span className={styles.companyIndustry}>{comp.industry}</span>
                  </div>
                </div>
                <p className={styles.companyDesc}>{comp.desc}</p>
                <div className={styles.companyMeta}>
                  <div className={styles.locationBadge}>
                    <MapPin size={14} /> {comp.location}
                  </div>
                  <a href={comp.website} target="_blank" rel="noreferrer" className={styles.websiteLink}>
                    Website <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionFooterCta}>
            <Link href="/company-members" className="btn-primary">
              Explore All Corporate Partners <ChevronRight size={18} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. EVENTS SECTION */}
      <section id="events" className={`${styles.sectionWrapper} ${styles.eventsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <Calendar size={14} style={{ marginRight: '6px' }} />
              Calendar
            </div>
            <h2 className="section-title">Upcoming & Featured Events</h2>
            <p className="section-subtitle">
              Join industry summits, hands-on masterclasses, and executive networking evenings.
            </p>
          </div>

          {/* Event Filter Tabs */}
          <div className={styles.filterBar}>
            {['All', 'Conferences', 'Workshops', 'Networking'].map((cat) => (
              <button
                key={cat}
                className={`${styles.filterTab} ${activeEventCategory === cat ? styles.filterTabActive : ''}`}
                onClick={() => setActiveEventCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Event Cards Grid */}
          <div className={styles.eventsGrid}>
            {filteredEvents.map((evt) => (
              <div key={evt.id} className={styles.eventCard}>
                <div className={styles.eventHeader}>
                  <div className={styles.eventDateBadge}>
                    <div className={styles.eventDateMonth}>{evt.dateMonth}</div>
                    <div className={styles.eventDateDay}>{evt.dateDay}</div>
                  </div>
                  <span className={styles.eventCategoryTag}>{evt.category}</span>
                </div>
                
                <div className={styles.eventContent}>
                  <h3 className={styles.eventTitle}>{evt.title}</h3>
                  <div className={styles.eventMetaItem}>
                    <Clock size={16} style={{ color: 'var(--secondary)' }} /> {evt.time}
                  </div>
                  <div className={styles.eventMetaItem}>
                    <MapPin size={16} style={{ color: 'var(--secondary)' }} /> {evt.location}
                  </div>
                  <p className={styles.eventDesc}>{evt.desc}</p>
                  <div className={styles.eventFooter}>
                    <Link href="/events" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                      Register / View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionFooterCta}>
            <Link href="/events" className={styles.secondaryBtn}>
              View Full Events Calendar <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. GALLERY SECTION */}
      <section id="gallery" className={`${styles.sectionWrapper} ${styles.gallerySection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <ImageIcon size={14} style={{ marginRight: '6px' }} />
              Highlights
            </div>
            <h2 className="section-title">Event & Community Gallery</h2>
            <p className="section-subtitle">
              Moments captured across our regional summits, award ceremonies, and interactive meetups.
            </p>
          </div>

          {/* Gallery Category Filter Tabs */}
          <div className={styles.filterBar}>
            {['All', 'Annual Summits', 'Award Ceremonies', 'Networking Meetups', 'Workshops'].map((cat) => (
              <button
                key={cat}
                className={`${styles.filterTab} ${activeGalleryCategory === cat ? styles.filterTabActive : ''}`}
                onClick={() => setActiveGalleryCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Images Grid */}
          <div className={styles.galleryGrid}>
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                className={styles.galleryCard}
                onClick={() => setSelectedGalleryImage(item)}
              >
                <img src={item.url} alt={item.title} className={styles.galleryImage} />
                <div className={styles.galleryOverlay}>
                  <h3 className={styles.galleryTitle}>{item.title}</h3>
                  <span className={styles.galleryCategory}>{item.category}</span>
                </div>
                <div className={styles.galleryIcon}>
                  <Camera size={18} />
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionFooterCta}>
            <Link href="/gallery" className="btn-primary">
              Browse Full Photo Gallery <ChevronRight size={18} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      {selectedGalleryImage && (
        <div className={styles.lightboxModal} onClick={() => setSelectedGalleryImage(null)}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.lightboxClose} onClick={() => setSelectedGalleryImage(null)}>
              <X size={20} />
            </button>
            <img 
              src={selectedGalleryImage.url} 
              alt={selectedGalleryImage.title} 
              style={{ width: '100%', maxHeight: '600px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--foreground)' }}>
                {selectedGalleryImage.title}
              </h3>
              <span className={styles.categoryTag} style={{ marginTop: '8px' }}>
                {selectedGalleryImage.category}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 7. CONTACT / LANDING CTA SECTION */}
      <section id="contact" className={`${styles.sectionWrapper} ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.badge} style={{ margin: '0 auto 12px' }}>
              <Mail size={14} style={{ marginRight: '6px' }} />
              Get In Touch
            </div>
            <h2 className="section-title">Connect With ABC Secretariat</h2>
            <p className="section-subtitle">
              Have questions regarding club membership, partnership opportunities, or upcoming events? Contact us today.
            </p>
          </div>

          <div className={styles.contactGrid}>
            <div className={styles.contactInfoCard}>
              <h3 className={styles.contactInfoTitle}>Advertisement Border Club</h3>
              <p className={styles.contactInfoDesc}>
                We are dedicated to supporting advertising professionals and agencies across all districts of Tamil Nadu.
              </p>

              <div className={styles.contactList}>
                <div className={styles.contactListItem}>
                  <div className={styles.contactListIcon}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>Headquarters</h4>
                    <p style={{ opacity: '0.85', fontSize: '0.9375rem' }}>
                      ABC Plaza, Mount Road, Anna Salai, Chennai, Tamil Nadu - 600002
                    </p>
                  </div>
                </div>

                <div className={styles.contactListItem}>
                  <div className={styles.contactListIcon}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>Helpline & Support</h4>
                    <p style={{ opacity: '0.85', fontSize: '0.9375rem' }}>
                      +91 44 2850 9900 / +91 98400 12345
                    </p>
                  </div>
                </div>

                <div className={styles.contactListItem}>
                  <div className={styles.contactListIcon}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>Official Email</h4>
                    <p style={{ opacity: '0.85', fontSize: '0.9375rem' }}>
                      secretariat@abc-tamilnadu.org
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.contactFormCard}>
              <h3 className={styles.contactFormTitle}>Send Us a Message</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for contacting ABC! We will get back to you shortly.'); }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Your Name</label>
                  <input type="text" placeholder="Enter your full name" required className={styles.formInput} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Email Address</label>
                  <input type="email" placeholder="name@domain.com" required className={styles.formInput} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className={styles.formInput} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Message</label>
                  <textarea rows={4} placeholder="How can we assist you?" required className={styles.formTextarea}></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                  Submit Inquiry <ArrowRight size={18} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
