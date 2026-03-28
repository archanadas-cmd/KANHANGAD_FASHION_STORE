import { cookies } from 'next/headers';
import { AdminSession } from '@/types/admin';

const ADMIN_COOKIE_NAME = 'admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export function verifyAdminPassword(password: string): boolean {
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
        console.error('ADMIN_PASSWORD environment variable is not set');
        return false;
    }
    return password === adminPassword;
}

export async function setAdminSession(): Promise<void> {
    const cookieStore = await cookies();
    const expiresAt = Date.now() + SESSION_DURATION;

    const session: AdminSession = {
        authenticated: true,
        expiresAt,
    };

    cookieStore.set(ADMIN_COOKIE_NAME, JSON.stringify(session), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: SESSION_DURATION / 1000,
        path: '/',
    });
}

export async function getAdminSession(): Promise<AdminSession> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME);

    if (!sessionCookie) {
        return { authenticated: false };
    }

    try {
        const session: AdminSession = JSON.parse(sessionCookie.value);

        // Check if session has expired
        if (session.expiresAt && session.expiresAt < Date.now()) {
            await clearAdminSession();
            return { authenticated: false };
        }

        return session;
    } catch (error) {
        console.error('Error parsing session cookie:', error);
        return { authenticated: false };
    }
}

export async function clearAdminSession(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(ADMIN_COOKIE_NAME);
}
