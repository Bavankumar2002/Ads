"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [birthdays, setBirthdays] = useState<any[]>([]);

  useEffect(() => {
    // Simulate fetching birthdays
    const fetchBirthdays = async () => {
      try {
        // Mock data for development
        const data = [
          { id: 1, name: 'S. Bavan', company: 'ABC Ads', message: 'Happy Birthday!' },
        ];
        setBirthdays(data);
      } catch (e) {
        console.error(e);
      }
    };

    fetchBirthdays();

    // Hide preloader after 3.5 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className={styles.content}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className={styles.logoAbc}
            >
              ABC
            </motion.div>
            
            {birthdays.length > 0 && (
              <motion.div
                className={styles.birthdaySection}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <h3>🎉 Today's Birthdays 🎉</h3>
                <div className={styles.birthdayCards}>
                  {birthdays.map((bday) => (
                    <div key={bday.id} className={styles.bdayCard}>
                      <div className={styles.bdayAvatar}>
                        {bday.name.charAt(0)}
                      </div>
                      <div className={styles.bdayInfo}>
                        <h4>{bday.name}</h4>
                        <p>{bday.company}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
