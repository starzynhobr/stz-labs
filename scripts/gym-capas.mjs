// Imagens de prévia dos links do STZ Gym: public/images/gym/links/<tipo>-<idioma>.png. Rode quando mudar o texto delas.
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { registerHooks } from 'node:module';

registerHooks({ resolve: (name, context, next) => { try { return next(name, context); } catch (error) { if (name.startsWith('.') && !name.endsWith('.js')) return next(`${name}.js`, context); throw error; } } });
const { ImageResponse } = createRequire(import.meta.url)('next/og');
const { GYM_LINK_KINDS, getGymLinkCopy } = await import('../data/stzGymLinks.js');
const { LOCALES } = await import('../lib/i18n.js');

const box = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const folder = new URL('../public/images/gym/links/', import.meta.url);
mkdirSync(folder, { recursive: true });
for (const locale of LOCALES) for (const [segment, name] of Object.entries(GYM_LINK_KINDS)) {
    const copy = getGymLinkCopy(locale);
    const kind = copy[name];
    // Título que leva o nome da pessoa não cabe numa imagem única: fica o tipo do convite.
    const personal = kind.title.includes('{id}');
    const image = new ImageResponse(box({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: 'linear-gradient(135deg, #0b0b12 0%, #1a1330 60%, #2a1650 100%)', color: '#ffffff', fontFamily: 'sans-serif' }, [
        box({ alignItems: 'center', gap: 20 }, [
            box({ width: 18, height: 18, borderRadius: 9, background: '#a78bfa' }),
            box({ fontSize: 34, fontWeight: 700, letterSpacing: 2 }, 'STZ GYM'),
            ...(personal ? [] : [box({ fontSize: 28, color: '#c4b5fd' }, `· ${kind.kicker}`)]),
        ]),
        box({ fontSize: personal ? 88 : 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1040 }, personal ? kind.kicker : kind.title),
        box({ fontSize: 28, color: '#d4d4f0' }, `${copy.play} · stzlabs.com`),
    ]), { width: 1200, height: 630 });
    writeFileSync(new URL(`${segment}-${locale}.png`, folder), Buffer.from(await image.arrayBuffer()));
}
