'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

async function countVisit() {
    const send = () => fetch('/api/devcity/visits', {
        method: 'POST',
        headers: { 'X-DevCity': 'visit' },
        credentials: 'same-origin',
    });
    // Serialize first loads across tabs so they share the same temporary marker.
    if (navigator.locks) await navigator.locks.request('stz-city-visit', send);
    else await send();
}

export default function CityVisit() {
    const path = usePathname();
    useEffect(() => {
        if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || !navigator.cookieEnabled) return;
        function visible() {
            if (document.visibilityState !== 'visible') return;
            document.removeEventListener('visibilitychange', visible);
            countVisit().catch(() => {});
        }
        document.addEventListener('visibilitychange', visible);
        visible();
        return () => document.removeEventListener('visibilitychange', visible);
    }, [path]);
    return null;
}
