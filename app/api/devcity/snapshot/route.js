const activity = 'https://raw.githubusercontent.com/starzynhobr/starzynhobr/main/assets/city.json';

// Uma leitura compartilhada por hora. A cidade inclui uma cópia para uso sem rede.
export const revalidate = 3600;
export const dynamic = 'force-static';

export async function GET() {
    try {
        const response = await fetch(activity, {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
        const snapshot = await response.json();
        if (snapshot?.schemaVersion !== 1 || snapshot.user !== 'starzynhobr'
            || !Array.isArray(snapshot.repos) || !snapshot.releases) {
            throw new Error('Formato de dados inválido');
        }
        return Response.json({ ok: true, snapshot });
    } catch (error) {
        console.warn('DevCity · dados públicos indisponíveis', error.message);
        return Response.json({ ok: false }, { status: 503 });
    }
}
