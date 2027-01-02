import { verify } from 'node:crypto';
import { moment } from '@/lib/moment';

const SECTIONS = ['novidades', 'melhorias', 'balanceamento', 'correcoes', 'conhecidos'];
const LIMIT = 4 * 1024 * 1024;
const b64url = (text) => Buffer.from(text, 'base64').toString('base64url');

const base = (game) => {
    const url = process.env.GAME_DOWNLOADS_URL || game.downloads;
    return url.endsWith('/') ? url : `${url}/`;
};

/** Mesma conferência do launcher: ECDSA P-256 sobre os bytes exatos do conteúdo. */
export function openEnvelope(text, keys) {
    const box = JSON.parse(text);
    const key = keys.find(({ id }) => id === box.keyId);
    if (!key) throw new Error('chave desconhecida');
    const payload = Buffer.from(box.payload, 'base64');
    // A chave vai direto para verify: o runtime da Cloudflare não confere com a que sai de createPublicKey.
    const publicKey = { kty: 'EC', crv: 'P-256', x: b64url(key.x), y: b64url(key.y) };
    if (!verify('sha256', payload, { key: publicKey, format: 'jwk', dsaEncoding: 'ieee-p1363' }, Buffer.from(box.signature, 'base64'))) throw new Error('assinatura inválida');
    return JSON.parse(payload.toString('utf8'));
}

const safePath = (path) => typeof path === 'string' && /^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(path) && !path.includes('..');
const link = (game, file) => (file && safePath(file.path) ? { url: base(game) + file.path, size: file.size, sha256: file.sha256 } : null);

export const formatSize = (bytes) => (
    bytes >= 1024 ** 3 ? `${(bytes / 1024 ** 3).toFixed(1).replace('.', ',')} GB` : `${Math.max(1, Math.round(bytes / 1024 ** 2))} MB`
);

/**
 * Versão publicada no canal do jogo, ou null quando ainda não há nenhuma ou o endereço não responde.
 * É a única fonte de versão, tamanho, links e notas: o site não guarda cópia.
 */
export async function loadRelease(game) {
    try {
        const keys = process.env.GAME_PUBLIC_KEYS ? JSON.parse(process.env.GAME_PUBLIC_KEYS) : game.keys;
        const response = await fetch(`${base(game)}${game.id}/${game.channel}/latest.json?${moment(60)}`, { next: { revalidate: 60 }, redirect: 'error', signal: AbortSignal.timeout(6000) });
        if (!response.ok) return null;
        const text = await response.text();
        if (text.length > LIMIT) throw new Error('resposta grande demais');
        const index = openEnvelope(text, keys);
        if (index.format !== 1 || index.kind !== 'channel' || index.product !== game.id || index.channel !== game.channel) throw new Error('é de outro produto');
        const notes = (index.history || []).map((note) => ({
            version: note.version, date: note.date, title: note.title || '', summary: note.summary || '', size: formatSize(note.totalSize), current: note.version === index.version,
            sections: (note.sections || []).filter(({ kind, items }) => SECTIONS.includes(kind) && items?.length).map(({ kind, items }) => ({ kind, items })),
        }));
        const launcher = link(game, index.launcher?.file);
        const zip = link(game, index.package);
        return {
            version: index.version, date: notes.find(({ current }) => current)?.date || index.publishedAt,
            launcher: launcher && { ...launcher, label: formatSize(launcher.size), version: index.launcher.version },
            zip: zip && { ...zip, label: formatSize(zip.size) },
            notes,
        };
    } catch (error) {
        console.error(`[games] versão de ${game.id} indisponível: ${error.message}`);
        return null;
    }
}
