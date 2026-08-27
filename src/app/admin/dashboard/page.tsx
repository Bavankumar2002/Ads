import pool from '@/lib/db';

export default async function DashboardHome() {
  let stats = {
    clubMembers: 0,
    companyMembers: 0,
    events: 0,
    messages: 0,
  };

  try {
    const [clubMembers]: any = await pool.query('SELECT COUNT(*) as count FROM club_members');
    const [companyMembers]: any = await pool.query('SELECT COUNT(*) as count FROM company_members');
    const [events]: any = await pool.query('SELECT COUNT(*) as count FROM events');
    const [messages]: any = await pool.query('SELECT COUNT(*) as count FROM messages');

    stats = {
      clubMembers: clubMembers[0].count,
      companyMembers: companyMembers[0].count,
      events: events[0].count,
      messages: messages[0].count,
    };
  } catch (error) {
    console.error('Failed to fetch stats', error);
  }

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Overview</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--card-foreground)', fontSize: '0.875rem' }}>Club Members</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{stats.clubMembers}</p>
        </div>
        
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--card-foreground)', fontSize: '0.875rem' }}>Company Members</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{stats.companyMembers}</p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--card-foreground)', fontSize: '0.875rem' }}>Upcoming Events</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{stats.events}</p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--card-foreground)', fontSize: '0.875rem' }}>Messages</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{stats.messages}</p>
        </div>
      </div>
    </div>
  );
}
