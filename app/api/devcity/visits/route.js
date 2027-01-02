import { NextResponse } from 'next/server';
import { isRedisConfigured, redisPipeline } from '@/lib/redis';

const counter = 'devcity:visits:v1';
const marker = 'stz_city_session';
const enabled = () => process.env.DEVCITY_VISITS === '1' && isRedisConfigured();
const empty = (status) => new NextResponse(null, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET() {
    if (!enabled()) return empty(404);
    try {
        const [value] = await redisPipeline([['GET', counter]]);
        return NextResponse.json({ sessions: Number(value ?? 0) }, {
            headers: { 'Cache-Control': 'public, max-age=30, s-maxage=60', 'Access-Control-Allow-Origin': '*' },
        });
    } catch {
        return empty(503);
    }
}

export async function POST(request) {
    if (!enabled()) return empty(404);
    if (request.headers.get('sec-fetch-site') !== 'same-origin' ||
        request.headers.get('x-devcity') !== 'visit') return empty(403);
    if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1') return empty(204);

    // Same constant for every browser. No visitor identifiers or request data in Redis.
    try {
        if (!request.cookies.has(marker)) await redisPipeline([['INCR', counter]]);
        const response = empty(204);
        response.cookies.set(marker, '1', {
            path: '/api/devcity/visits', maxAge: 1800, httpOnly: true,
            secure: request.nextUrl.protocol === 'https:', sameSite: 'strict',
        });
        return response;
    } catch {
        return empty(503);
    }
}
