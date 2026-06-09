import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'hotels';
    const location = searchParams.get('location') || '';

    try {
        if (type === 'hotels') {
            const sql = `
                SELECT h.*, d.name as destination_name 
                FROM hotels h
                JOIN destinations d ON h.destination_id = d.id
                WHERE d.name ILIKE $1 OR h.name ILIKE $1
            `;
            const res = await query(sql, [`%${location}%`]);
            return NextResponse.json({ type, data: res.rows });
        }
        else if (type === 'tours') {
            const sql = `
                SELECT t.*, d.name as destination_name
                FROM tours t
                JOIN destinations d ON t.destination_id = d.id
                WHERE d.name ILIKE $1 OR t.name ILIKE $1
            `;
            const res = await query(sql, [`%${location}%`]);
            return NextResponse.json({ type, data: res.rows });
        }
    } catch (e) {
        console.error("DB Error in GET /api/search:", e);
        return NextResponse.json({ type, data: [], error: 'Internal Server Error' }, { status: 500 });
    }
    return NextResponse.json({ type, data: [] });
}
