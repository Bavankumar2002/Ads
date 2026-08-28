"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [birthdays, setBirthdays] = useState<any[]>([]);
  const [currentBdayIndex, setCurrentBdayIndex] = useState(0);

  useEffect(() => {
    // Simulate fetching birthdays
    const fetchBirthdays = async () => {
      try {
        // Mock data with multiple people to show the slideshow effect
        const data = [
          { id: 1, name: 'S. Bavan', company: 'ABC Ads', message: 'Happy Birthday!' },
          { id: 2, name: 'Emily Chen', company: 'Creative Dept', message: 'Have a great day!' },
          { id: 3, name: 'Raj Patel', company: 'Marketing Team', message: 'Wishing you the best!' }
        ];
        setBirthdays(data);
      } catch (e) {
        console.error(e);
      }
    };

    fetchBirthdays();
  }, []);

  useEffect(() => {
    if (birthdays.length === 0) {
      // If no birthdays, just hide after a default time
      const timer = setTimeout(() => setLoading(false), 3000);
      return () => clearTimeout(timer);
    }

    const timePerProfile = 3500; // 3.5 seconds per birthday
    const totalTime = birthdays.length * timePerProfile;

    // Cycle through profiles
    let interval: NodeJS.Timeout;
    if (birthdays.length > 1) {
      interval = setInterval(() => {
        setCurrentBdayIndex((prev) => (prev + 1) % birthdays.length);
      }, timePerProfile);
    }

    // Hide preloader after showing all profiles
    const timer = setTimeout(() => {
      setLoading(false);
    }, totalTime + 500); // slight buffer for final transition

    return () => {
      if (interval) clearInterval(interval);
      clearTimeout(timer);
    };
  }, [birthdays]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.8, ease: 'easeInOut' } }}
        >
          <button 
            className={styles.closeButton} 
            onClick={() => setLoading(false)}
            aria-label="Skip preloader"
          >
            &times;
          </button>

          <div className={styles.content}>
            <div className={styles.logoContainer}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={styles.logoAbc}
              >
                ABC
              </motion.div>
              
              <motion.div 
                className={styles.loadingBarContainer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <motion.div 
                  className={styles.loadingBar}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ 
                    duration: (birthdays.length > 0 ? birthdays.length * 3.5 : 3), 
                    ease: "linear" 
                  }}
                />
              </motion.div>
            </div>
            
            {birthdays.length > 0 && (
              <motion.div
                className={styles.birthdaySection}
                initial={{ y: 30, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3>
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
                  >
                    🎉
                  </motion.span>
                  Today's Birthdays
                  <motion.span
                    animate={{ rotate: [0, -15, 15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
                  >
                    🎉
                  </motion.span>
                </h3>
                
                <div className={styles.birthdayCards} style={{ position: 'relative', overflow: 'hidden' }}>
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={currentBdayIndex}
                      className={styles.profileCard}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <div className={styles.profileAvatar}>
                        {birthdays[currentBdayIndex].name.charAt(0)}
                      </div>
                      <div className={styles.profileInfo}>
                        <h4>{birthdays[currentBdayIndex].name}</h4>
                        <p>{birthdays[currentBdayIndex].company}</p>
                        <div className={styles.messageBadge}>
                          {birthdays[currentBdayIndex].message || "Happy Birthday!"}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
