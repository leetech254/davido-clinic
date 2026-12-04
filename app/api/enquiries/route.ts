import { NextResponse } from 'next/server';
import { getDb } from '@/lib/data';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ['name', 'contact', 'message'];
    if (required.some((key) => typeof body[key] !== 'string' || !body[key].trim())) return NextResponse.json({ error: 'Please complete your name, phone / WhatsApp number, and message.' }, { status: 400 });
    if (body.consent !== true) return NextResponse.json({ error: 'Please agree that the clinic may contact you about this enquiry.' }, { status: 400 });
    const db = await getDb();
    if (!db) return NextResponse.json({ error: 'Enquiries are temporarily unavailable. Please WhatsApp 0712 729 894 instead.' }, { status: 503 });
    const enquiry = { name: body.name.trim().slice(0, 120), contact: body.contact.trim().slice(0, 40), email: typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '', learner: typeof body.learner === 'string' ? body.learner.trim().slice(0, 120) : '', grade: typeof body.grade === 'string' ? body.grade.trim().slice(0, 80) : '', programme: typeof body.programme === 'string' ? body.programme.trim().slice(0, 120) : '', format: typeof body.format === 'string' ? body.format.trim().slice(0, 80) : '', location: typeof body.location === 'string' ? body.location.trim().slice(0, 120) : '', message: body.message.trim().slice(0, 2000), status: 'new', createdAt: new Date(), source: 'website' };
    const result = await db.collection('enquiries').insertOne(enquiry);
    return NextResponse.json({ ok: true, id: result.insertedId.toString(), message: 'Thank you. Your enquiry has been received. The clinic will contact you soon.' });
  } catch { return NextResponse.json({ error: 'We could not receive the enquiry. Please try again or WhatsApp 0712 729 894.' }, { status: 500 }); }
}
