import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // ── Admin routes ─────────────────────────────────────────
    if (pathname.startsWith('/admin')) {
        if (pathname === '/admin/login') return NextResponse.next();

        const sessionCookie = request.cookies.get('admin_session');
        if (!sessionCookie) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        try {
            const session = JSON.parse(sessionCookie.value);
            if (session.expiresAt && session.expiresAt < Date.now()) {
                const res = NextResponse.redirect(new URL('/admin/login', request.url));
                res.cookies.delete('admin_session');
                return res;
            }
            return NextResponse.next();
        } catch {
            const res = NextResponse.redirect(new URL('/admin/login', request.url));
            res.cookies.delete('admin_session');
            return res;
        }
    }

    // ── Store-admin routes ────────────────────────────────────
    if (pathname.startsWith('/store-admin')) {
        if (pathname === '/store-admin/login') return NextResponse.next();

        const storeToken = request.cookies.get('store_token');
        if (!storeToken) {
            return NextResponse.redirect(new URL('/store-admin/login', request.url));
        }

        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/store-admin/:path*'],
};
