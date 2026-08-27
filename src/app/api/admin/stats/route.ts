import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [[clubRes]]: any = await pool.query('SELECT COUNT(*) as count FROM club_members');
    const [[companyRes]]: any = await pool.query('SELECT COUNT(*) as count FROM company_members');
    const [[eventRes]]: any = await pool.query('SELECT COUNT(*) as count FROM events');
    const [[msgRes]]: any = await pool.query('SELECT COUNT(*) as count FROM messages');

    return NextResponse.json({
      clubMembers: clubRes?.count || 0,
      companyMembers: companyRes?.count || 0,
      events: eventRes?.count || 0,
      messages: msgRes?.count || 0,
    });
  } catch (error: any) {
    console.error('Stats API error:', error);
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}
