import { NextResponse } from 'next/server';
import { EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(EMPLOYEE_SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
