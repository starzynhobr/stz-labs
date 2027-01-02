import { NextResponse } from 'next/server';
import { getGame } from '@/data/games';
import { moment } from '@/lib/moment';

/** Estado do servidor do jogo. Passa por aqui para o navegador só falar com este domínio, e para mil visitas virarem um pedido. */
export async function GET(_request, { params }) {
    const game = getGame((await params).game);
    if (!game) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    let state = 'offline';
    let message = '';
    try {
        const response = await fetch(`${process.env.GAME_STATUS_URL || game.status}?${moment(20)}`, { next: { revalidate: 20 }, redirect: 'error', signal: AbortSignal.timeout(5000) });
        if (response.ok) {
            const body = await response.json();
            state = body.maintenance ? 'maintenance' : body.ok ? 'online' : 'offline';
            message = typeof body.message === 'string' ? body.message.slice(0, 200) : '';
        }
    } catch { /* sem resposta: desligado */ }
    return NextResponse.json({ state, message }, { headers: { 'Cache-Control': 'public, s-maxage=20, stale-while-revalidate=40' } });
}
