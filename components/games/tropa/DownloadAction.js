import Image from 'next/image';
import { fill } from '@/lib/games/text';

export default function DownloadAction({ game, release, showCrest = true, compact = false }) {
    const primary = release?.launcher || release?.zip || null;
    const hasLauncher = Boolean(release?.launcher);
    const secondaryZip = hasLauncher && release?.zip ? release.zip : null;

    if (!release || !primary) {
        return (
            <div className="tropa-hero-actions">
                <div className="tropa-download-row">
                    <button
                        type="button"
                        disabled
                        className={`tropa-btn-gold${showCrest ? ' tropa-btn-gold-crest' : ''}`}
                    >
                        {showCrest ? (
                            <Image
                                src={game.crest}
                                alt=""
                                width={50}
                                height={60}
                                className="tropa-btn-crest-img"
                                sizes="50px"
                                style={{ width: 50, height: 'auto' }}
                            />
                        ) : null}
                        <span>{game.ui.soon}</span>
                    </button>
                </div>
                <p className="tropa-soon-note">
                    {game.ui.noVersion}
                </p>
                {!compact ? (
                    <div className="tropa-download-meta">
                        <span>{game.platform}</span>
                    </div>
                ) : null}
            </div>
        );
    }

    const primaryLabel = hasLauncher ? game.ui.getLauncher : game.ui.getZip;

    return (
        <div className="tropa-hero-actions">
            <div className="tropa-download-row">
                <a
                    href={primary.url}
                    download
                    className={`tropa-btn-gold${showCrest ? ' tropa-btn-gold-crest' : ''}`}
                >
                    {showCrest ? (
                        <Image
                            src={game.crest}
                            alt=""
                            width={50}
                            height={60}
                            className="tropa-btn-crest-img"
                            sizes="50px"
                            style={{ width: 50, height: 'auto' }}
                        />
                    ) : null}
                    <span>{primaryLabel}</span>
                </a>
                {secondaryZip ? (
                    <a href={secondaryZip.url} download className="tropa-download-alt">
                        {fill(game.ui.orZip, { size: secondaryZip.label })}
                    </a>
                ) : null}
            </div>
            <div className="tropa-download-meta">
                <span>{fill(game.ui.version, { version: release.version })}</span>
                <span className="tropa-download-meta-dot" aria-hidden="true">·</span>
                <span>{primary.label}</span>
                {!compact ? (
                    <>
                        <span className="tropa-download-meta-dot" aria-hidden="true">·</span>
                        <span>{game.platform}</span>
                    </>
                ) : null}
            </div>
            {!compact ? <p className="tropa-soon-note">{secondaryZip ? `${fill(game.ui.launcherNote, { size: secondaryZip.label })} ` : ''}{game.ui.inviteNote}</p> : null}
        </div>
    );
}
