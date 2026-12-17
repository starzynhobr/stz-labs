import { ImageResponse } from 'next/og';
import {
    GYM_LINK_KINDS,
    displayGymLinkId,
    fillGymLinkText,
    getGymLinkCopy,
    parseGymLinkId,
} from '../../../../../../../data/stzGymLinks';
import { isLocale } from '../../../../../../../lib/i18n';

export const alt = 'STZ Gym';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Prévia do link no WhatsApp e afins: tipo do link, título e o @ ou código. */
export default async function Image({ params }) {
    const { locale, segment, id: raw } = await params;
    const valid = isLocale(locale) && GYM_LINK_KINDS[segment];
    const id = valid ? parseGymLinkId(segment, raw) : null;
    const copy = getGymLinkCopy(valid ? locale : undefined);
    const kind = id ? copy[GYM_LINK_KINDS[segment]] : null;
    const shownId = id ? displayGymLinkId(segment, id) : '';

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px 80px',
                    background: 'linear-gradient(135deg, #0b0b12 0%, #1a1330 60%, #2a1650 100%)',
                    color: '#ffffff',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div
                        style={{
                            display: 'flex',
                            width: 18,
                            height: 18,
                            borderRadius: 9,
                            background: '#a78bfa',
                        }}
                    />
                    <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, letterSpacing: 2 }}>STZ GYM</div>
                    {kind && (
                        <div style={{ display: 'flex', fontSize: 28, color: '#c4b5fd' }}>· {kind.kicker}</div>
                    )}
                </div>

                <div style={{ display: 'flex', fontSize: 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1040 }}>
                    {kind ? fillGymLinkText(kind.title, shownId) : 'STZ Gym'}
                </div>

                <div style={{ display: 'flex', fontSize: 28, color: '#d4d4f0' }}>
                    {copy.play} · stzlabs.com
                </div>
            </div>
        ),
        size
    );
}
