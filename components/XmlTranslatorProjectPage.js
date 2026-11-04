"use client";

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { downloadPath } from '../lib/downloadPath';
import ProjectFeatureShowcase from './ProjectFeatureShowcase';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

const REPO_URL = 'https://github.com/starzynhobr/STZ-XML-Translator';

// Os nomes dos provedores são marcas e não mudam com o idioma; o tipo e a nota sim.
const PROVIDERS = ['Google Translate', 'Gemini', 'DeepL', 'Microsoft Azure', 'Ollama'];

const copy = {
    pt: {
        eyebrow: 'Tradução de XML para modders',
        title: 'Traduza o texto.',
        titleAccent: 'A estrutura fica intacta.',
        description: 'O STZ XML Translator extrai só os campos que você escolhe, traduz em lote com IA ou tradução automática e devolve o arquivo com tags, atributos e ordem dos nós exatamente como estavam.',
        download: 'Baixar para Windows', source: 'Código no GitHub', free: 'Funciona sem chave de API', license: 'GPLv3 / Comercial',
        sample: ['Lâmina de Brasa', 'Uma espada curta que guarda o calor da forja.'],
        sampleOriginal: 'original', sampleTranslated: 'traduzido', sampleNote: 'id, rarity e a ordem das tags não mudam',
        specs: [['Versão', null], ['Sistema', 'Windows 10 e 11'], ['Interface', 'Tauri + React'], ['Provedores', '5'], ['Idiomas do app', '5'], ['Licença', 'GPLv3 / Comercial']],
        flowEyebrow: 'Como funciona', flowTitle: 'Três passos, do arquivo original ao traduzido',
        flow: [
            ['Abra o jogo', 'Crie um projeto com a pasta do jogo. O app acha os XMLs e já marca os campos de texto; IDs, números e caminhos ficam de fora.'],
            ['Traduza', 'Arquivo por arquivo ou o projeto inteiro de uma vez. Dá para cancelar e retomar depois do mesmo ponto.'],
            ['Teste no jogo', 'Aplique a tradução com backup e abra o jogo direto do app. Se algo der errado, restaure os originais com um clique.'],
        ],
        providersEyebrow: 'Provedores', providersTitle: 'Escolha quem traduz',
        providersDescription: 'Troque de provedor a qualquer momento sem perder o progresso da sessão.',
        providerColumns: ['Provedor', 'Tipo', 'O que precisa'],
        providers: [
            ['Tradução automática', 'Nada. Gratuito e sem chave.'],
            ['IA', 'Chave de API. Agrupa textos repetidos e traduz os nomes primeiro, para manter a consistência.'],
            ['Tradução automática', 'Chave de API.'],
            ['Tradução automática', 'Chave de API.'],
            ['IA local', 'Ollama instalado. Roda no seu PC, com modelos como Llama 3.'],
        ],
        screensEyebrow: 'Por dentro', screensTitle: 'Conheça as telas',
        featuresEyebrow: 'Recursos', featuresTitle: 'Feito para não quebrar o jogo',
        features: [
            ['Integridade do XML', 'A extração e a injeção preservam atributos, namespaces e a ordem dos nós. Só o texto dos campos escolhidos muda.'],
            ['Histórico e memória', 'Cada versão de uma entrada fica guardada. Busque no projeto inteiro e reaproveite traduções anteriores.'],
            ['Teste com segurança', 'Antes de aplicar ao jogo, o app guarda os arquivos originais. Restaurar devolve o jogo como estava.'],
            ['Builds novas do jogo', 'Quando o jogo atualiza, o projeto passa para a build nova e reaproveita o que já foi traduzido.'],
        ],
        finalTitle: 'Pronto para traduzir?', finalDescription: 'Baixe o instalador para Windows. Não pede permissão de administrador.',
    },
    en: {
        eyebrow: 'XML translation for modders',
        title: 'Translate the text.',
        titleAccent: 'The structure stays intact.',
        description: 'STZ XML Translator extracts only the fields you choose, translates them in batch with AI or machine translation, and returns the file with tags, attributes and node order exactly as they were.',
        download: 'Download for Windows', source: 'Source on GitHub', free: 'Works without an API key', license: 'GPLv3 / Commercial',
        sample: ['Lâmina de Brasa', 'Uma espada curta que guarda o calor da forja.'],
        sampleOriginal: 'original', sampleTranslated: 'translated', sampleNote: 'id, rarity and tag order do not change',
        specs: [['Version', null], ['System', 'Windows 10 and 11'], ['Interface', 'Tauri + React'], ['Providers', '5'], ['App languages', '5'], ['License', 'GPLv3 / Commercial']],
        flowEyebrow: 'How it works', flowTitle: 'Three steps from the original file to the translated one',
        flow: [
            ['Open the game', 'Create a project from the game folder. The app finds the XMLs and marks the text fields; IDs, numbers and paths stay out.'],
            ['Translate', 'File by file or the whole project at once. You can cancel and resume later from the same point.'],
            ['Test in the game', 'Apply the translation with a backup and start the game from the app. If something is off, restore the originals in one click.'],
        ],
        providersEyebrow: 'Providers', providersTitle: 'Choose who translates',
        providersDescription: 'Switch providers at any time without losing the session progress.',
        providerColumns: ['Provider', 'Type', 'What it needs'],
        providers: [
            ['Machine translation', 'Nothing. Free and keyless.'],
            ['AI', 'API key. Groups repeated texts and translates names first to keep them consistent.'],
            ['Machine translation', 'API key.'],
            ['Machine translation', 'API key.'],
            ['Local AI', 'Ollama installed. Runs on your PC with models such as Llama 3.'],
        ],
        screensEyebrow: 'Inside', screensTitle: 'See the screens',
        featuresEyebrow: 'Features', featuresTitle: 'Built not to break the game',
        features: [
            ['XML integrity', 'Extraction and injection preserve attributes, namespaces and node order. Only the text of the chosen fields changes.'],
            ['History and memory', 'Every version of an entry is kept. Search the whole project and reuse earlier translations.'],
            ['Test safely', 'Before applying to the game, the app keeps the original files. Restoring puts the game back as it was.'],
            ['New game builds', 'When the game updates, the project moves to the new build and reuses what was already translated.'],
        ],
        finalTitle: 'Ready to translate?', finalDescription: 'Download the Windows installer. No administrator permission required.',
    },
    es: {
        eyebrow: 'Traducción de XML para modders',
        title: 'Traduce el texto.',
        titleAccent: 'La estructura queda intacta.',
        description: 'STZ XML Translator extrae solo los campos que eliges, los traduce por lotes con IA o traducción automática y devuelve el archivo con etiquetas, atributos y orden de nodos tal como estaban.',
        download: 'Descargar para Windows', source: 'Código en GitHub', free: 'Funciona sin clave de API', license: 'GPLv3 / Comercial',
        sample: ['Hoja de Brasa', 'Una espada corta que conserva el calor de la forja.'],
        sampleOriginal: 'original', sampleTranslated: 'traducido', sampleNote: 'id, rarity y el orden de las etiquetas no cambian',
        specs: [['Versión', null], ['Sistema', 'Windows 10 y 11'], ['Interfaz', 'Tauri + React'], ['Proveedores', '5'], ['Idiomas de la app', '5'], ['Licencia', 'GPLv3 / Comercial']],
        flowEyebrow: 'Cómo funciona', flowTitle: 'Tres pasos, del archivo original al traducido',
        flow: [
            ['Abre el juego', 'Crea un proyecto con la carpeta del juego. La app encuentra los XML y marca los campos de texto; IDs, números y rutas quedan fuera.'],
            ['Traduce', 'Archivo por archivo o el proyecto entero de una vez. Puedes cancelar y retomar después desde el mismo punto.'],
            ['Prueba en el juego', 'Aplica la traducción con copia de seguridad y abre el juego desde la app. Si algo falla, restaura los originales con un clic.'],
        ],
        providersEyebrow: 'Proveedores', providersTitle: 'Elige quién traduce',
        providersDescription: 'Cambia de proveedor en cualquier momento sin perder el progreso de la sesión.',
        providerColumns: ['Proveedor', 'Tipo', 'Qué necesita'],
        providers: [
            ['Traducción automática', 'Nada. Gratis y sin clave.'],
            ['IA', 'Clave de API. Agrupa textos repetidos y traduce primero los nombres para mantenerlos coherentes.'],
            ['Traducción automática', 'Clave de API.'],
            ['Traducción automática', 'Clave de API.'],
            ['IA local', 'Ollama instalado. Funciona en tu PC con modelos como Llama 3.'],
        ],
        screensEyebrow: 'Por dentro', screensTitle: 'Conoce las pantallas',
        featuresEyebrow: 'Funciones', featuresTitle: 'Hecho para no romper el juego',
        features: [
            ['Integridad del XML', 'La extracción y la inyección conservan atributos, namespaces y el orden de los nodos. Solo cambia el texto de los campos elegidos.'],
            ['Historial y memoria', 'Cada versión de una entrada queda guardada. Busca en todo el proyecto y reutiliza traducciones anteriores.'],
            ['Prueba con seguridad', 'Antes de aplicar al juego, la app guarda los archivos originales. Restaurar deja el juego como estaba.'],
            ['Nuevas builds del juego', 'Cuando el juego se actualiza, el proyecto pasa a la nueva build y reutiliza lo ya traducido.'],
        ],
        finalTitle: '¿Listo para traducir?', finalDescription: 'Descarga el instalador para Windows. No pide permisos de administrador.',
    },
    fr: {
        eyebrow: 'Traduction de XML pour moddeurs',
        title: 'Traduisez le texte.',
        titleAccent: 'La structure reste intacte.',
        description: 'STZ XML Translator extrait uniquement les champs que vous choisissez, les traduit par lots avec l’IA ou la traduction automatique et rend le fichier avec ses balises, ses attributs et l’ordre des nœuds tels quels.',
        download: 'Télécharger pour Windows', source: 'Code sur GitHub', free: 'Fonctionne sans clé d’API', license: 'GPLv3 / Commerciale',
        sample: ['Lame de Braise', 'Une épée courte qui garde la chaleur de la forge.'],
        sampleOriginal: 'original', sampleTranslated: 'traduit', sampleNote: 'id, rarity et l’ordre des balises ne changent pas',
        specs: [['Version', null], ['Système', 'Windows 10 et 11'], ['Interface', 'Tauri + React'], ['Fournisseurs', '5'], ['Langues de l’app', '5'], ['Licence', 'GPLv3 / Commerciale']],
        flowEyebrow: 'Fonctionnement', flowTitle: 'Trois étapes, du fichier original au fichier traduit',
        flow: [
            ['Ouvrez le jeu', 'Créez un projet à partir du dossier du jeu. L’application trouve les XML et coche les champs de texte ; IDs, nombres et chemins restent à l’écart.'],
            ['Traduisez', 'Fichier par fichier ou tout le projet d’un coup. Vous pouvez annuler et reprendre plus tard au même endroit.'],
            ['Testez dans le jeu', 'Appliquez la traduction avec une sauvegarde et lancez le jeu depuis l’application. En cas de souci, restaurez les originaux en un clic.'],
        ],
        providersEyebrow: 'Fournisseurs', providersTitle: 'Choisissez qui traduit',
        providersDescription: 'Changez de fournisseur à tout moment sans perdre la progression de la session.',
        providerColumns: ['Fournisseur', 'Type', 'Ce qu’il faut'],
        providers: [
            ['Traduction automatique', 'Rien. Gratuit et sans clé.'],
            ['IA', 'Clé d’API. Regroupe les textes répétés et traduit d’abord les noms pour rester cohérent.'],
            ['Traduction automatique', 'Clé d’API.'],
            ['Traduction automatique', 'Clé d’API.'],
            ['IA locale', 'Ollama installé. Tourne sur votre PC avec des modèles comme Llama 3.'],
        ],
        screensEyebrow: 'En détail', screensTitle: 'Découvrez les écrans',
        featuresEyebrow: 'Fonctionnalités', featuresTitle: 'Conçu pour ne pas casser le jeu',
        features: [
            ['Intégrité du XML', 'L’extraction et l’injection préservent les attributs, les espaces de noms et l’ordre des nœuds. Seul le texte des champs choisis change.'],
            ['Historique et mémoire', 'Chaque version d’une entrée est conservée. Cherchez dans tout le projet et réutilisez les traductions précédentes.'],
            ['Testez sans risque', 'Avant d’appliquer au jeu, l’application garde les fichiers originaux. Restaurer remet le jeu tel qu’il était.'],
            ['Nouvelles versions du jeu', 'Quand le jeu est mis à jour, le projet passe à la nouvelle version et réutilise ce qui est déjà traduit.'],
        ],
        finalTitle: 'Prêt à traduire ?', finalDescription: 'Téléchargez l’installateur Windows. Aucun droit administrateur requis.',
    },
    de: {
        eyebrow: 'XML-Übersetzung für Modder',
        title: 'Übersetze den Text.',
        titleAccent: 'Die Struktur bleibt unverändert.',
        description: 'STZ XML Translator extrahiert nur die Felder, die du auswählst, übersetzt sie stapelweise mit KI oder maschineller Übersetzung und gibt die Datei mit Tags, Attributen und Knotenreihenfolge genau wie zuvor zurück.',
        download: 'Für Windows herunterladen', source: 'Code auf GitHub', free: 'Funktioniert ohne API-Schlüssel', license: 'GPLv3 / Kommerziell',
        sample: ['Glutklinge', 'Ein Kurzschwert, das die Wärme der Schmiede bewahrt.'],
        sampleOriginal: 'Original', sampleTranslated: 'übersetzt', sampleNote: 'id, rarity und die Reihenfolge der Tags bleiben gleich',
        specs: [['Version', null], ['System', 'Windows 10 und 11'], ['Oberfläche', 'Tauri + React'], ['Anbieter', '5'], ['App-Sprachen', '5'], ['Lizenz', 'GPLv3 / Kommerziell']],
        flowEyebrow: 'So funktioniert es', flowTitle: 'Drei Schritte von der Originaldatei zur Übersetzung',
        flow: [
            ['Spiel öffnen', 'Lege ein Projekt mit dem Spielordner an. Die App findet die XMLs und markiert die Textfelder; IDs, Zahlen und Pfade bleiben außen vor.'],
            ['Übersetzen', 'Datei für Datei oder das ganze Projekt auf einmal. Du kannst abbrechen und später an derselben Stelle weitermachen.'],
            ['Im Spiel testen', 'Übernimm die Übersetzung mit Backup und starte das Spiel direkt aus der App. Stimmt etwas nicht, stellst du die Originale mit einem Klick wieder her.'],
        ],
        providersEyebrow: 'Anbieter', providersTitle: 'Wähle, wer übersetzt',
        providersDescription: 'Wechsle den Anbieter jederzeit, ohne den Fortschritt der Sitzung zu verlieren.',
        providerColumns: ['Anbieter', 'Typ', 'Voraussetzung'],
        providers: [
            ['Maschinelle Übersetzung', 'Nichts. Kostenlos und ohne Schlüssel.'],
            ['KI', 'API-Schlüssel. Fasst wiederholte Texte zusammen und übersetzt Namen zuerst, damit sie einheitlich bleiben.'],
            ['Maschinelle Übersetzung', 'API-Schlüssel.'],
            ['Maschinelle Übersetzung', 'API-Schlüssel.'],
            ['Lokale KI', 'Installiertes Ollama. Läuft auf deinem PC mit Modellen wie Llama 3.'],
        ],
        screensEyebrow: 'Im Detail', screensTitle: 'Die Ansichten',
        featuresEyebrow: 'Funktionen', featuresTitle: 'Gebaut, damit das Spiel nicht kaputtgeht',
        features: [
            ['XML-Integrität', 'Extraktion und Injektion erhalten Attribute, Namespaces und Knotenreihenfolge. Nur der Text der gewählten Felder ändert sich.'],
            ['Verlauf und Gedächtnis', 'Jede Version eines Eintrags bleibt erhalten. Durchsuche das ganze Projekt und nutze frühere Übersetzungen wieder.'],
            ['Sicher testen', 'Vor dem Übernehmen ins Spiel sichert die App die Originaldateien. Wiederherstellen setzt das Spiel zurück.'],
            ['Neue Spielversionen', 'Wenn das Spiel aktualisiert wird, zieht das Projekt auf die neue Version um und nutzt Übersetztes weiter.'],
        ],
        finalTitle: 'Bereit zum Übersetzen?', finalDescription: 'Lade das Windows-Installationsprogramm herunter. Keine Administratorrechte nötig.',
    },
    it: {
        eyebrow: 'Traduzione di XML per modder',
        title: 'Traduci il testo.',
        titleAccent: 'La struttura resta intatta.',
        description: 'STZ XML Translator estrae solo i campi che scegli, li traduce in batch con IA o traduzione automatica e restituisce il file con tag, attributi e ordine dei nodi esattamente com’erano.',
        download: 'Scarica per Windows', source: 'Codice su GitHub', free: 'Funziona senza chiave API', license: 'GPLv3 / Commerciale',
        sample: ['Lama di Brace', 'Una spada corta che conserva il calore della forgia.'],
        sampleOriginal: 'originale', sampleTranslated: 'tradotto', sampleNote: 'id, rarity e l’ordine dei tag non cambiano',
        specs: [['Versione', null], ['Sistema', 'Windows 10 e 11'], ['Interfaccia', 'Tauri + React'], ['Provider', '5'], ['Lingue dell’app', '5'], ['Licenza', 'GPLv3 / Commerciale']],
        flowEyebrow: 'Come funziona', flowTitle: 'Tre passaggi, dal file originale a quello tradotto',
        flow: [
            ['Apri il gioco', 'Crea un progetto con la cartella del gioco. L’app trova gli XML e seleziona i campi di testo; ID, numeri e percorsi restano fuori.'],
            ['Traduci', 'File per file o l’intero progetto in una volta. Puoi annullare e riprendere più tardi dallo stesso punto.'],
            ['Prova nel gioco', 'Applica la traduzione con backup e avvia il gioco dall’app. Se qualcosa non va, ripristina gli originali con un clic.'],
        ],
        providersEyebrow: 'Provider', providersTitle: 'Scegli chi traduce',
        providersDescription: 'Cambia provider in qualsiasi momento senza perdere i progressi della sessione.',
        providerColumns: ['Provider', 'Tipo', 'Cosa serve'],
        providers: [
            ['Traduzione automatica', 'Niente. Gratuito e senza chiave.'],
            ['IA', 'Chiave API. Raggruppa i testi ripetuti e traduce prima i nomi per mantenerli coerenti.'],
            ['Traduzione automatica', 'Chiave API.'],
            ['Traduzione automatica', 'Chiave API.'],
            ['IA locale', 'Ollama installato. Gira sul tuo PC con modelli come Llama 3.'],
        ],
        screensEyebrow: 'All’interno', screensTitle: 'Scopri le schermate',
        featuresEyebrow: 'Funzioni', featuresTitle: 'Fatto per non rompere il gioco',
        features: [
            ['Integrità dell’XML', 'Estrazione e iniezione preservano attributi, namespace e ordine dei nodi. Cambia solo il testo dei campi scelti.'],
            ['Cronologia e memoria', 'Ogni versione di una voce resta salvata. Cerca in tutto il progetto e riusa le traduzioni precedenti.'],
            ['Prova in sicurezza', 'Prima di applicare al gioco, l’app conserva i file originali. Ripristinare riporta il gioco com’era.'],
            ['Nuove build del gioco', 'Quando il gioco si aggiorna, il progetto passa alla nuova build e riusa ciò che è già tradotto.'],
        ],
        finalTitle: 'Pronto a tradurre?', finalDescription: 'Scarica l’installer per Windows. Non richiede permessi di amministratore.',
    },
};

const FEATURE_ICONS = [
    'M8 6 3 12l5 6M16 6l5 6-5 6M14 4l-4 16',
    'M4 12a8 8 0 1 0 3-6.2M4 4v5h5M12 8v4l3 2',
    'M7 4l13 8-13 8z',
    'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
];

const SAMPLE_ORIGINAL = ['Ember Blade', 'A short sword that keeps the warmth of the forge.'];

function Eyebrow({ children }) {
    return <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--accent)]">{children}</p>;
}

function Icon({ d, className = '' }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d={d} />
        </svg>
    );
}

/**
 * Painel de código sempre escuro, como um editor: as cores fixas mantêm o
 * contraste do realce de sintaxe em qualquer tema do site.
 */
function XmlPanel({ file, label, values, highlight = false }) {
    const tag = 'text-[#7d8799]';
    const attr = 'text-[#9aa5b8]';
    const text = highlight ? 'rounded bg-[var(--accent)]/15 px-1 text-[var(--accent)]' : 'text-[#e6e8ec]';

    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e0f11]">
            <div className="flex h-9 items-center justify-between border-b border-white/5 bg-[#121316] px-4 font-mono text-[11px]">
                <span className="text-white/50">{file}</span>
                <span className={highlight ? 'text-[var(--accent)]' : 'text-white/40'}>{label}</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 md:text-[13px]">
                <code>
                    <span className={tag}>&lt;item </span><span className={attr}>id=&quot;1001&quot; rarity=&quot;rare&quot;</span><span className={tag}>&gt;</span>{'\n'}
                    {'  '}<span className={tag}>&lt;name&gt;</span><span className={text}>{values[0]}</span><span className={tag}>&lt;/name&gt;</span>{'\n'}
                    {'  '}<span className={tag}>&lt;description&gt;</span><span className={text}>{values[1]}</span><span className={tag}>&lt;/description&gt;</span>{'\n'}
                    <span className={tag}>&lt;/item&gt;</span>
                </code>
            </pre>
        </div>
    );
}

export default function XmlTranslatorProjectPage({ initialRelease = null, showcase = [] }) {
    const { lang } = useLanguage();
    const text = copy[lang] || copy.en;
    const version = initialRelease?.version || null;
    const downloadHref = downloadPath(lang, 'stz-xml-translator');
    const releaseUrl = version ? `${REPO_URL}/releases/tag/v${version}` : `${REPO_URL}/releases/latest`;

    return (
        <main className="min-h-screen overflow-hidden bg-transparent pb-24 pt-28 text-[var(--text-primary)]">
            {/* Hero */}
            <section className="container mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <Badge variant="stable" className="mb-6">{version ? `STZ XML Translator ${version}` : 'STZ XML Translator'}</Badge>
                    <Eyebrow>{text.eyebrow}</Eyebrow>
                    <h1 className="mb-6 text-4xl font-bold tracking-[-0.04em] text-[var(--text-heading)] md:text-5xl">
                        {text.title}
                        <span className="block text-[var(--accent)]">{text.titleAccent}</span>
                    </h1>
                    <p className="mb-9 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">{text.description}</p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="primary" size="default">
                            <Link href={downloadHref}>{text.download}{version ? ` · ${version}` : ''}</Link>
                        </Button>
                        <Button asChild variant="secondary" size="default">
                            <a href={REPO_URL} target="_blank" rel="noreferrer">{text.source}</a>
                        </Button>
                    </div>
                    <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--accent)]">{text.free}</span>
                        <span aria-hidden="true">·</span>
                        <span>{text.license}</span>
                    </p>
                </div>

                <div className="grid gap-3 lg:col-span-7">
                    <XmlPanel file="items_en.xml" label={text.sampleOriginal} values={SAMPLE_ORIGINAL} />
                    <div aria-hidden="true" className="flex items-center gap-3 px-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span className="text-lg leading-none text-[var(--accent)]">↓</span>
                        {text.sampleNote}
                    </div>
                    <XmlPanel file="items_translated.xml" label={text.sampleTranslated} values={text.sample} highlight />
                </div>
            </section>

            {/* Flow */}
            <section className="container mx-auto max-w-6xl px-6 pb-24">
                <Eyebrow>{text.flowEyebrow}</Eyebrow>
                <h2 className="mb-10 max-w-2xl text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{text.flowTitle}</h2>
                <ol className="grid gap-4 md:grid-cols-3">
                    {text.flow.map(([title, description], i) => (
                        <li key={title} className="relative rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-2)] p-6">
                            <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-sm font-bold text-[var(--text-on-accent)]">{i + 1}</span>
                            <h3 className="mb-2 font-bold text-[var(--text-heading)]">{title}</h3>
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
                            {i < text.flow.length - 1 && (
                                <span aria-hidden="true" className="absolute -right-3 top-9 z-10 hidden text-[var(--accent)] md:block">→</span>
                            )}
                        </li>
                    ))}
                </ol>
            </section>

            {/* Providers */}
            <section className="container mx-auto max-w-6xl px-6 pb-24">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Eyebrow>{text.providersEyebrow}</Eyebrow>
                        <h2 className="mb-4 text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{text.providersTitle}</h2>
                        <p className="leading-relaxed text-[var(--text-secondary)]">{text.providersDescription}</p>
                    </div>
                    <div className="overflow-x-auto rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] lg:col-span-8">
                        <table className="w-full min-w-[520px] text-left text-sm">
                            <thead>
                                <tr className="border-b [border-color:var(--border-subtle)]">
                                    {text.providerColumns.map((column) => (
                                        <th key={column} scope="col" className="px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{column}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {PROVIDERS.map((name, i) => (
                                    <tr key={name} className="border-b [border-color:var(--border-subtle)] last:border-0">
                                        <th scope="row" className="whitespace-nowrap px-5 py-4 font-bold text-[var(--text-heading)]">{name}</th>
                                        <td className="whitespace-nowrap px-5 py-4 text-[var(--text-secondary)]">{text.providers[i][0]}</td>
                                        <td className="px-5 py-4 text-[var(--text-secondary)]">{text.providers[i][1]}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Screens */}
            {showcase.length > 0 && (
                <>
                    <section className="container mx-auto max-w-6xl px-6 pb-10">
                        <Eyebrow>{text.screensEyebrow}</Eyebrow>
                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{text.screensTitle}</h2>
                    </section>
                    <ProjectFeatureShowcase items={showcase} />
                </>
            )}

            {/* Features */}
            <section className="container mx-auto max-w-6xl px-6 pb-24">
                <Eyebrow>{text.featuresEyebrow}</Eyebrow>
                <h2 className="mb-10 text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{text.featuresTitle}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {text.features.map(([title, description], i) => (
                        <article key={title} className="rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] p-7 shadow-[var(--shadow-card)] transition-colors hover:[border-color:var(--border-hover)]">
                            <Icon d={FEATURE_ICONS[i]} className="mb-5 size-8 text-[var(--accent)]" />
                            <h3 className="mb-2 text-lg font-bold text-[var(--text-heading)]">{title}</h3>
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Specs */}
            <section className="container mx-auto max-w-6xl px-6 pb-24">
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--border-subtle)] md:grid-cols-6">
                    {text.specs.map(([label, value]) => (
                        <div key={label} className="bg-[var(--surface-1)] p-5">
                            <dt className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{label}</dt>
                            <dd className="font-semibold text-[var(--text-heading)]">
                                {value ?? (
                                    <a href={releaseUrl} target="_blank" rel="noreferrer" className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]">
                                        {version || '—'}
                                    </a>
                                )}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Final CTA */}
            <section className="container mx-auto max-w-6xl px-6 text-center">
                <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-5xl">{text.finalTitle}</h2>
                <p className="mb-8 text-[var(--text-secondary)]">{text.finalDescription}</p>
                <Button asChild variant="primary" size="default"><Link href={downloadHref}>{text.download}</Link></Button>
            </section>
        </main>
    );
}
