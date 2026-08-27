"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Users, Building, Calendar, Image as ImageIcon, MessageSquare, LogOut, LayoutDashboard } from 'lucide-react';
import styles from './layout.module.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Club Members', path: '/admin/dashboard/club-members', icon: Users },
    { name: 'Company Members', path: '/admin/dashboard/company-members', icon: Building },
    { name: 'Events', path: '/admin/dashboard/events', icon: Calendar },
    { name: 'Gallery', path: '/admin/dashboard/gallery', icon: ImageIcon },
    { name: 'Messages', path: '/admin/dashboard/messages', icon: MessageSquare },
  ];

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          ABC Admin
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut size={20} />
          Logout
        </button>
      </aside>
      
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Advertisement Border Club</h2>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
