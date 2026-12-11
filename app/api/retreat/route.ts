import { NextResponse } from 'next/server';

const disabled = () => NextResponse.json({ error: 'This personal website does not provide member registration, accounts, or bookings.' }, { status: 410 });

export const GET = disabled;
export const POST = disabled;
export const PUT = disabled;
export const PATCH = disabled;
export const DELETE = disabled;
