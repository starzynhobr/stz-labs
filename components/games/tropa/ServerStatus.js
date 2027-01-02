'use client';

import { useEffect, useState } from 'react';

const POLL_MS = 60_000;

export default function ServerStatus({ gameId, labels, tone = 'dark' }) {
    const [status, setStatus] = useState({ state: 'loading', message: '' });

    useEffect(() => {
        let active = true;
        let timerId = null;

        async function check() {
            if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
            try {
                const res = await fetch(`/api/games/${gameId}/status`, { cache: 'no-store' });
                if (!res.ok) throw new Error('status');
                const data = await res.json();
                const nextState = ['online', 'offline', 'maintenance'].includes(data?.state) ? data.state : 'offline';
                const nextMessage = typeof data?.message === 'string' ? data.message.trim() : '';
                if (active) setStatus({ state: nextState, message: nextMessage });
            } catch {
                if (active) setStatus({ state: 'offline', message: '' });
            }
        }

        function schedule() {
            if (timerId) clearInterval(timerId);
            timerId = setInterval(() => {
                if (document.visibilityState === 'visible') check();
            }, POLL_MS);
        }

        function handleVisibility() {
            if (document.visibilityState === 'visible') {
                check();
                schedule();
            } else if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        check();
        schedule();
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            active = false;
            if (timerId) clearInterval(timerId);
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, [gameId]);

    const label = labels[status.state] || labels.offline;
    const extraMessage = status.state === 'maintenance' && status.message ? status.message : '';

    return (
        <div
            className={`tropa-status tropa-status-${status.state}${tone === 'light' ? ' tropa-status-light' : ''}`}
            role="status"
            aria-live="polite"
        >
            <span className="tropa-status-dot" aria-hidden="true" />
            <span className="tropa-status-text">{label}</span>
            {extraMessage ? <span className="tropa-status-msg">— {extraMessage}</span> : null}
        </div>
    );
}
