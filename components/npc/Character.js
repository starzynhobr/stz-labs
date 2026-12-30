'use client';
import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from 'react';
import Dialogue from './Dialogue';
import Profile from './Profile';
import { loadJournal, saveJournal, nextDialogue, total } from './journal';

const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(notify) {
    const query = window.matchMedia(motionQuery);
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
}

export default function Character({ locale, text: t }) {
    const root = useRef(null),
        data = useRef(null),
        bubble = useRef(null);
    const [active, setActive] = useState(false),
        [journal, setJournal] = useState({ seen: [] });
    const [speech, speak] = useState(''),
        [sleep, setSleep] = useState(false),
        [purple, setPurple] = useState(0);
    const [id, setId] = useState(0);
    const reduce = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
    const say = useCallback((line) => {
        clearTimeout(bubble.current);
        speak(line);
        bubble.current = setTimeout(() => speak(''), 5000);
    }, []);
    const update = useCallback((value) => {
        data.current = value;
        saveJournal(value);
        setJournal(value);
    }, []);
    const toggleSkin = useCallback(() => {
        if (!data.current) return;
        const skin = !data.current.skin;
        update({ ...data.current, skin });
        say(skin ? t.mage : t.normal);
    }, [update, say, t]);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setActive(entry.isIntersecting);
                if (!entry.isIntersecting || data.current) return;
                const initial = nextDialogue(loadJournal());
                update(initial);
                setId(initial.last);
                if (new Date().getHours() < 6) say(t.night);
                else if (initial.visits >= 3 && Math.random() < 0.45)
                    say(t.welcome);
            },
            { threshold: 0.18 },
        );
        observer.observe(root.current);
        return () => {
            observer.disconnect();
            clearTimeout(bubble.current);
        };
    }, [say, update, t]);
    useEffect(() => {
        if (!active) return;
        let keys = '',
            timer;
        function wake() {
            clearTimeout(timer);
            setSleep(false);
            timer = setTimeout(() => setSleep(true), 120000);
        }
        function key(event) {
            wake();
            if (
                event.repeat ||
                event.ctrlKey ||
                event.altKey ||
                event.metaKey ||
                event.target.isContentEditable ||
                event.target.closest('input,select,textarea,dialog')
            )
                return;
            keys = (keys + event.key.toLowerCase()).slice(-3);
            if (keys === 'stz') toggleSkin();
        }
        const events = ['pointermove', 'pointerdown', 'scroll'];
        events.forEach((name) =>
            window.addEventListener(name, wake, { passive: true }),
        );
        window.addEventListener('keydown', key);
        timer = setTimeout(() => setSleep(true), 120000);
        return () => {
            clearTimeout(timer);
            events.forEach((name) => window.removeEventListener(name, wake));
            window.removeEventListener('keydown', key);
        };
    }, [active, toggleSkin]);
    function again() {
        if (!data.current) return;
        if (data.current.pending == null) {
            const next = nextDialogue(data.current);
            update(next);
            setId(next.last);
        }
        if (root.current.getBoundingClientRect().top < -50)
            root.current.scrollIntoView({
                behavior: reduce ? 'instant' : 'smooth',
            });
    }
    function replay(index) {
        update({ ...data.current, last: index });
        setId(index);
    }
    return (
        <section
            ref={root}
            id="about"
            aria-labelledby="npc-title"
            className={
                'relative isolate mt-24 grid scroll-mt-24 items-center gap-12 overflow-hidden rounded-[var(--radius-card)] border border-[#643d86] px-[6%] py-10 text-[#fdf3ff] [color-scheme:dark] [&_button]:cursor-pointer [&_button:disabled]:cursor-default md:grid-cols-[1.08fr_1fr] md:gap-[7%] md:px-[6.5%] ' +
                (purple
                    ? 'bg-[radial-gradient(ellipse_at_top,#51266d,transparent_58%),linear-gradient(#140d26,#140d26)]'
                    : 'bg-[radial-gradient(ellipse_at_top,#50266d,transparent_58%),linear-gradient(#140d26,#140d26)]')
            }
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-conic-gradient(from_45deg,#0002_0_25%,transparent_0_50%)] bg-size-[24px_24px]"
            />
            <Dialogue
                key={id + '-' + journal.seen.length}
                t={t}
                journal={journal}
                id={id}
                again={again}
                acknowledge={() => update({ ...data.current, pending: null })}
                replay={replay}
                animate={
                    journal.seen.length > 0 &&
                    !reduce &&
                    typeof CSS !== 'undefined' &&
                    !!CSS.highlights &&
                    typeof Highlight !== 'undefined'
                }
            />
            <Profile
                t={t}
                locale={locale}
                active={active}
                reduce={reduce}
                again={again}
                skin={journal.skin}
                toggleSkin={toggleSkin}
                complete={journal.seen.length === total}
                say={say}
                speech={speech}
                sleep={sleep}
                setColor={setPurple}
            />
        </section>
    );
}
