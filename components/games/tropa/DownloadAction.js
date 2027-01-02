import Image from 'next/image';

export default function DownloadAction({ game, release, showCrest = true, compact = false }) {
    const launcher = release?.launcher;

    if (!launcher) {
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

    return (
        <div className="tropa-hero-actions">
            <div className="tropa-download-row">
                <a
                    href={launcher.url}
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
                    <span>{game.ui.getLauncher}</span>
                </a>
            </div>
            <div className="tropa-download-meta">
                <span>Launcher {launcher.version}</span>
                <span className="tropa-download-meta-dot" aria-hidden="true">·</span>
                <span>{launcher.label}</span>
                {!compact ? (
                    <>
                        <span className="tropa-download-meta-dot" aria-hidden="true">·</span>
                        <span>{game.platform}</span>
                    </>
                ) : null}
            </div>
            {!compact ? <p className="tropa-soon-note">{game.ui.launcherNote} {game.ui.inviteNote}</p> : null}
        </div>
    );
}
