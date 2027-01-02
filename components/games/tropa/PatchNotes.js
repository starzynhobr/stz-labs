import './tropa.css';
import { fill, formatDate } from '@/lib/games/text';
import DownloadAction from './DownloadAction';
import ServerStatus from './ServerStatus';
import TropaNavBar from './TropaNavBar';

export default function PatchNotes({ game, release }) {
    const notes = release?.notes || [];

    return (
        <div className="tropa">
            <TropaNavBar game={game} active="patch-notes" />

            <section className="tropa-sub-hero tropa-dark">
                <div className="tropa-wrap">
                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: 12,
                            marginBottom: 14,
                        }}
                    >
                        <span className="tropa-badge-alpha">{game.channelName}</span>
                        <ServerStatus gameId={game.id} labels={game.ui.status} />
                    </div>
                    <h1>{game.ui.patchNotes}</h1>
                    <p>{fill(game.ui.notesLead, { name: game.name })}{game.ui.onlyPortuguese ? ` ${game.ui.onlyPortuguese}` : ''}</p>

                    {release ? (
                        <div style={{ marginTop: 22 }}>
                            <DownloadAction game={game} release={release} showCrest={false} />
                        </div>
                    ) : (
                        <p style={{ marginTop: 14, color: 'var(--tr-cream-soft)', fontSize: '0.95rem' }}>
                            {game.platform}
                        </p>
                    )}
                </div>
            </section>

            <div className="tropa-divider" style={{ backgroundColor: '#2a180e' }} aria-hidden="true">
                <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
                    <path d="M0,28 L160,12 L310,32 L490,14 L670,34 L860,10 L1050,30 L1240,14 L1440,26 L1440,60 L0,60 Z" fill="#f3e6c8" />
                </svg>
            </div>

            <section className="tropa-sub-body tropa-light">
                <div className="tropa-wrap">
                    {!release || notes.length === 0 ? (
                        <div className="tropa-empty-box">
                            <h2 className="tropa-h3">{game.ui.soon}</h2>
                            <p>
                                {game.ui.noNotes}
                            </p>
                        </div>
                    ) : (
                        <div className="tropa-notes-stack">
                            {notes.map((note) => (
                                <article
                                    key={note.version}
                                    className={`tropa-note-card${note.current ? ' tropa-note-card-current' : ''}`}
                                >
                                    <header className="tropa-note-head">
                                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
                                            <h2 className="tropa-note-ver">v{note.version}</h2>
                                            {note.current ? (
                                                <span className="tropa-badge-draft">{game.ui.current}</span>
                                            ) : null}
                                        </div>
                                        <span style={{ fontWeight: 800 }}>
                                            {formatDate(note.date, game.locale)} · {note.size}
                                        </span>
                                    </header>

                                    <div className="tropa-note-body">
                                        {note.title ? <h3 className="tropa-h3" lang="pt-BR">{note.title}</h3> : null}
                                        {note.summary ? <p lang="pt-BR" style={{ margin: 0 }}>{note.summary}</p> : null}

                                        {note.sections?.length ? (
                                            <div className="tropa-note-sections">
                                                {note.sections.map((section) => (
                                                    <div key={section.kind} className="tropa-note-group">
                                                        <h3 className="tropa-h3">{game.ui.sections[section.kind]}</h3>
                                                        <ul lang="pt-BR">
                                                            {section.items.map((item) => (
                                                                <li key={item}>{item}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : null}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
