import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { AudioLines, Pause, Play } from 'lucide-react';
import { Alias } from './Dialogue';

const items = [
    ['XML Translator', 'stz-xml-translator'],
    ['STZ Lyrics', 'stz-lyrics'],
    ['STZ Suite', 'stz-suite'],
    ['STZ PDF Suite', 'stz-pdf-suite'],
];

function Inventory({ t, locale }) {
    const [selected, select] = useState(0);
    const [name, slug] = items[selected];
    return (
        <div className="text-center">
            <div className="font-mono text-xs tracking-widest text-[#ffdb8b] uppercase">
                ◆　{t.inventory}　◆
            </div>
            <div className="mx-auto my-3 flex max-w-[310px] justify-center gap-2.5">
                {items.map(([title], i) => (
                    <button
                        key={title}
                        aria-label={title}
                        title={title}
                        aria-pressed={i === selected}
                        onClick={() => select(i)}
                        className="grid aspect-square w-[21%] place-items-center rounded-lg border border-[#734899] bg-linear-to-b from-[#352052] to-[#170d2b] hover:border-[#ffdc86] aria-pressed:border-[#ffdc86] aria-pressed:shadow-[inset_0_0_15px_#fd548d55,0_0_0_2px_#ff58a255]"
                    >
                        {i === 0 ? (
                            <Image
                                src="/images/npc/blade.svg"
                                width={57}
                                height={50}
                                alt=""
                            />
                        ) : i === 1 ? (
                            <AudioLines size={34} color="#a4f6df" />
                        ) : i === 2 ? (
                            <b className="rotate-12 rounded-lg bg-[#276cff] px-2 text-2xl">
                                S
                            </b>
                        ) : (
                            <Image
                                src="/images/projects/stz-pdf-suite/forma/Forma.png"
                                width={31}
                                height={44}
                                alt=""
                            />
                        )}
                    </button>
                ))}
            </div>
            <div
                aria-live="polite"
                className="rounded-lg border border-[#53346f] bg-[#120a22aa] p-3 text-[13px] text-[#dbc6ea]"
            >
                <Link
                    prefetch={false}
                    className="mb-1 block text-[15px] font-bold text-[#ffdb8b] hover:underline"
                    href={'/' + locale + '/projects/' + slug}
                >
                    {name} ↗
                </Link>
                {t.descriptions[selected]}
            </div>
        </div>
    );
}

function Skills({ t, active, reduce }) {
    const [index, next] = useState(0),
        [manual, pause] = useState(null);
    const paused = manual ?? reduce;
    useEffect(() => {
        if (!active || paused) return;
        const timer = setTimeout(
            () => next((index + 1) % t.skills.length),
            4200,
        );
        return () => clearTimeout(timer);
    }, [active, paused, index, t.skills.length]);
    return (
        <dd className="flex items-center justify-end gap-2">
            <button
                className="grid text-right hover:text-[#ffdb8b]"
                onClick={() => next((index + 1) % t.skills.length)}
                title={t.next}
            >
                {t.skills.map((item, i) => (
                    <span
                        key={item}
                        className={
                            'col-start-1 row-start-1 self-center text-balance motion-safe:transition-opacity ' +
                            (index === i
                                ? 'opacity-100'
                                : 'invisible opacity-0')
                        }
                    >
                        {item}
                    </span>
                ))}
            </button>
            <button
                className="grid size-6 shrink-0 place-items-center rounded-full bg-purple-400/15 text-pink-200"
                aria-label={paused ? t.resume : t.pause}
                onClick={() => pause(!paused)}
            >
                {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>
        </dd>
    );
}

function Palette({ t, setColor }) {
    const ref = useRef(null);
    const [answer, respond] = useState('');
    return (
        <>
            <div className="flex items-center justify-between font-mono text-xs tracking-widest text-pink-400">
                ✦<span className="text-[#ffdb8b] uppercase">{t.sheet}</span>
                <button
                    aria-label={t.secret}
                    className="relative -m-2 p-2 hover:text-yellow-200 hover:before:absolute hover:before:right-full hover:before:content-['Psst…']"
                    onClick={() => {
                        respond('');
                        ref.current.showModal();
                    }}
                >
                    ✦
                </button>
            </div>
            <dialog
                aria-label={t.side}
                ref={ref}
                className="fixed inset-0 m-auto w-[min(90vw,440px)] rounded-2xl border border-[#a665ad] bg-[#211230] p-7 text-white backdrop:bg-black/70"
            >
                <form method="dialog">
                    <button
                        className="float-right text-xl"
                        aria-label={t.close}
                    >
                        ×
                    </button>
                </form>
                <small className="text-[#ffdb8b]">✦ {t.side}</small>
                <h3 className="my-3 font-[Georgia] text-4xl italic">
                    {t.purple}
                </h3>
                {t.help}
                <div className="my-5 grid grid-cols-2 gap-3">
                    {['#50266D', '#51266D'].map((color, i) => (
                        <button
                            key={color}
                            className={
                                'rounded-xl border border-purple-300/40 py-7 hover:border-yellow-200 ' +
                                (i ? 'bg-[#51266D]' : 'bg-[#50266D]')
                            }
                            onClick={() => {
                                setColor(i);
                                respond(i ? t.other : t.answer);
                            }}
                        >
                            {color}
                        </button>
                    ))}
                </div>
                <p role="status" className="text-[#ffdb8b]">
                    {answer}
                </p>
            </dialog>
        </>
    );
}

export default function Profile({
    t,
    locale,
    active,
    reduce,
    again,
    skin,
    toggleSkin,
    complete,
    say,
    speech,
    sleep,
    setColor,
}) {
    const [role, setRole] = useState(0),
        [mission, setMission] = useState(false),
        [photo, setPhoto] = useState(false);
    const hits = useRef(0),
        pokes = useRef(0),
        taps = useRef(0);
    const portrait = photo
        ? '/images/npc/photo.webp'
        : skin
          ? '/images/npc/mage.svg'
          : '/images/npc/daniel.svg';
    return (
        <div className="mx-auto flex w-full max-w-[460px] min-w-0 flex-col gap-5">
            <Palette t={t} setColor={setColor} />
            <div className="text-center">
                <div className="relative mx-auto mb-3 size-[min(42vw,176px)]">
                    <button
                        title={t.again}
                        aria-label={t.again}
                        className={
                            'absolute inset-0 isolate grid place-items-center ' +
                            (sleep ? '-rotate-6 brightness-80' : '')
                        }
                        onClick={() => {
                            if (++pokes.current % 10 === 0) say(t.wait);
                            else again();
                        }}
                    >
                        <span
                            className={
                                'absolute inset-[11%] -z-10 rotate-45 bg-[#28173f] ' +
                                (complete
                                    ? 'shadow-[0_0_0_2px_#fff5ba,0_0_0_5px_#8e581b,0_0_0_7px_#ffda70,0_0_26px_#ffbc3999]'
                                    : 'shadow-[0_0_0_2px_#ff67b0,0_0_0_6px_#1e0e32,0_0_0_7px_#ba88ee,0_0_32px_#ff409a66]')
                            }
                        />
                        <Image
                            src={portrait}
                            alt=""
                            width={176}
                            height={176}
                            className={
                                'size-[91%] rounded-full border-2 border-[#210f38] bg-linear-to-b ring-[#ffdb8b] ' +
                                (skin
                                    ? 'from-[#033c50] to-[#05787a] '
                                    : 'from-[#79398e] to-[#292048] ') +
                                (complete ? 'ring-4' : 'ring-1')
                            }
                        />
                    </button>
                    {!photo && (
                        <button
                            title={t.charm}
                            aria-label={t.charm}
                            onClick={() => say(t.charm)}
                            className="absolute top-[59%] left-[30%] h-[12%] w-[40%] opacity-0 hover:opacity-100 focus-visible:opacity-100"
                        >
                            <svg
                                viewBox="0 0 16 5"
                                className="drop-shadow-[0_0_4px_gold]"
                            >
                                <path
                                    d="M1 1v2h3V2h2V1h4v1h2v1h3V1"
                                    stroke="#ffea80"
                                    fill="none"
                                />
                            </svg>
                        </button>
                    )}
                    {sleep && (
                        <b className="absolute top-3 -right-2 -rotate-12 font-mono text-2xl text-[#ffdb8b] motion-safe:animate-pulse">
                            Zzz
                        </b>
                    )}
                    {speech && (
                        <div
                            role="status"
                            className="pointer-events-none absolute bottom-[70%] left-1/2 z-10 w-max max-w-[min(72vw,260px)] -translate-x-1/2 rounded-xl border border-[#ffdc8f] bg-[#231233] px-3 py-2 text-sm text-[#fff2cf] shadow-xl"
                        >
                            {speech}
                        </div>
                    )}
                    <button
                        onClick={() => setPhoto(!photo)}
                        aria-label={t.photo}
                        title={t.photo}
                        className="absolute right-0 bottom-1 grid size-9 place-items-center rounded-full border border-[#bf84df] bg-[#442460] hover:bg-[#bf3279]"
                    >
                        ⇄
                    </button>
                </div>
                <h3
                    className={
                        'font-[Georgia] text-[clamp(28px,4vw,38px)] font-bold leading-tight tracking-[-.045em] ' +
                        (skin ? 'text-[#8affed]' : 'text-[#ffdb8b]')
                    }
                >
                    <button
                        onClick={() => {
                            if (++taps.current % 3 === 0) {
                                setPhoto(false);
                                toggleSkin();
                            }
                        }}
                    >
                        {'StarzynhoBR'}
                    </button>
                </h3>
                <p className="text-sm text-[#dfcbea]">
                    <Alias label={t.name}>Daniel Silva</Alias> · NPC
                </p>
            </div>
            <dl className="grid grid-cols-[minmax(0,35%)_1fr] text-[13px] leading-snug lg:text-[15px] [&>*]:border-b [&>*]:border-[#c998eb2b] [&>*]:py-2 [&>dd]:text-right [&>dt]:flex [&>dt]:items-center [&>dt]:pr-2 [&>dt]:font-medium [&>dt]:text-[#dfa8fa]">
                <dt>{t.job}</dt>
                <dd>
                    <button
                        title={t.swap}
                        onClick={() => setRole((role + 1) % 3)}
                    >
                        {t.roles[role]} ⇄
                    </button>
                </dd>
                <dt>{t.guild}</dt>
                <dd>STZ Labs</dd>
                <dt>{t.mission}</dt>
                <dd>
                    <button
                        className="text-right hover:text-[#ffdb8b]"
                        onClick={() => {
                            if (++hits.current % 3 === 0) {
                                setMission(!mission);
                                say(mission ? t.reset : t.tomorrow);
                            }
                        }}
                    >
                        {mission ? t.procrastinate : t.goal}
                    </button>
                </dd>
                <dt>{t.passives}</dt>
                <Skills t={t} active={active} reduce={reduce} />
            </dl>
            <Inventory t={t} locale={locale} />
        </div>
    );
}
