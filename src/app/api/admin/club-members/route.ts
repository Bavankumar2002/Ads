import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM club_members ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, designation, company_name, category, photo_url, phone, email, linkedin, dob } = body;

    if (!name || !designation || !company_name) {
      return NextResponse.json({ error: 'Name, designation, and company name are required' }, { status: 400 });
    }

    const [result]: any = await pool.query(
      'INSERT INTO club_members (name, designation, company_name, category, photo_url, phone, email, linkedin, dob) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, designation, company_name, category || 'Executive Board', photo_url || null, phone || null, email || null, linkedin || null, dob || null]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await pool.query('DELETE FROM club_members WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
