const key = 'stz.npc.v1';
export const total = 8;
const ids = Array.from({ length: total }, (_, i) => i);

export function loadJournal() {
    let data = {};
    try {
        data = JSON.parse(localStorage.getItem(key)) || {};
    } catch {}
    const seen = ids.filter(
        (i) => Array.isArray(data.seen) && data.seen.includes(i),
    );
    return {
        seen,
        last: data.last,
        visits: (Number(data.visits) || 0) + 1,
        misses: Number(data.misses) || 0,
        skin: !!data.skin,
        pending: seen.includes(data.pending) ? data.pending : null,
    };
}

export function saveJournal(journal) {
    try {
        localStorage.setItem(key, JSON.stringify(journal));
    } catch {
        /* Private browsing can disable storage. */
    }
}

export function nextDialogue(journal) {
    if (journal.pending != null) return journal;
    const { seen, last, misses } = journal;
    const missing = ids.filter((id) => !seen.includes(id));
    // The final entry is guaranteed. Never repeat more than twice without a discovery.
    const guaranteed =
        missing.length === 1 || (missing.length > 0 && misses >= 2);
    const pool = guaranteed ? missing : ids.filter((i) => i !== last);
    const weight = (i) =>
        (i === 7 ? 3 : i === 6 ? 7 : 15) * (seen.includes(i) ? 1 : 2);
    let roll = Math.random() * pool.reduce((sum, i) => sum + weight(i), 0);
    const id = pool.find((i) => (roll -= weight(i)) < 0) ?? pool[0];
    const fresh = !seen.includes(id);
    const updated = fresh ? [...seen, id] : seen;
    return {
        ...journal,
        seen: updated,
        last: id,
        misses: fresh ? 0 : misses + 1,
        pending: fresh && (id >= 6 || updated.length === total) ? id : null,
    };
}
