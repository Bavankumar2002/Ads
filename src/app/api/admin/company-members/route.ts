import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM company_members ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, logo_url, industry, description, location, website, phone, email } = body;

    if (!name || !industry) {
      return NextResponse.json({ error: 'Company name and industry are required' }, { status: 400 });
    }

    const [result]: any = await pool.query(
      'INSERT INTO company_members (name, logo_url, industry, description, location, website, phone, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, logo_url || null, industry, description || '', location || 'Chennai, TN', website || null, phone || null, email || null]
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

    await pool.query('DELETE FROM company_members WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
