/**
 * STZ Gym — convite para o teste fechado e telas reais do app.
 * A ordem dos três passos é a que o Google Play exige: grupo, inscrição, instalação.
 */

import { GYM_SLUG } from './stzGym';
import { GYM_PACKAGE, GYM_PLAY_URL } from './stzGymLinks';

export const GYM_TEST_ANCHOR = 'testar';

const STEP_URLS = [
    'https://groups.google.com/g/stz-gym-testers',
    `https://play.google.com/apps/testing/${GYM_PACKAGE}`,
    GYM_PLAY_URL,
];

/** As telas existem nos idiomas do app; o italiano do site mostra as em inglês. */
const SHOT_LOCALES = ['pt', 'en', 'es', 'fr', 'de'];

export const gymShot = (locale, name) => (
    `/images/projects/${GYM_SLUG}/${SHOT_LOCALES.includes(locale) ? locale : 'en'}/${name}`
);

/** Telas do app na página. `wide` ocupa duas colunas; `art` já vem composta, sem moldura. */
export const GYM_SHOWCASE = [
    { id: 'muscles', wide: true },
    { id: 'boss' },
    { id: 'pact' },
    { id: 'skills', wide: true },
    { id: 'cards', art: true, wide: true },
    { id: 'run', art: true },
];

/** Temas mostrados na página, com o nome que têm no app. */
export const GYM_THEME_SHOTS = [
    { id: 'inverno_eterno', name: 'Inverno Eterno' },
    { id: 'lua_de_sangue', name: 'Lua de Sangue' },
    { id: 'constelacao', name: 'Constelação' },
    { id: 'synthwave', name: 'Synthwave' },
    { id: 'brutal', name: 'Brutal' },
    { id: 'forja_primordial', name: 'Forja Primordial' },
];

const betaCopy = {
    pt: {
        headline: ['Treine.', 'Suba de rank.'],
        lead: 'Cada série vira poder. Registre treinos, corridas e dieta, acompanhe sua evolução e enfrente chefes com os amigos.',
        join: 'Quero testar', preview: 'Mexer na prévia', about: 'Conhecer o app', facts: ['Android', 'Grátis', 'Sem anúncios'],
        shotRank: 'Tela de rank do STZ Gym, com nível, poder e atributos',
        shotBoss: 'Tela do chefe da semana no STZ Gym, o Gigante de Gelo',
        inviteTitle: 'Entre na fase de testes',
        inviteText: 'São três passos, nesta ordem. Use em todos a mesma conta Google da Play Store do seu celular.',
        steps: [
            { title: 'Entre no grupo', text: 'Com a conta Google aberta no navegador, toque em Participar do grupo.', action: 'Abrir o grupo' },
            { title: 'Aceite o convite', text: 'Na página do Google Play, confirme que quer ser testador.', action: 'Aceitar o convite' },
            { title: 'Instale o app', text: 'Baixe pela Play Store. A liberação pode levar alguns minutos.', action: 'Abrir na Play Store' },
        ],
        founderTitle: 'Quem testa vira Fundador',
        founderText: 'Conecte sua conta Google no app e conclua 3 treinos, ou envie uma sugestão na Comunidade, antes do lançamento. Você ganha o título Fundador, uma estrela numerada no card e um tema animado exclusivo.',
        stayTitle: 'Fique por 14 dias',
        stayText: 'O Google só libera o lançamento com testadores inscritos por 14 dias seguidos. Se puder, não saia do teste antes disso.',
        showcaseTitle: 'O que já dá para testar',
        showcase: {
            muscles: { title: 'Veja o que você treinou', text: 'O mapa do corpo mostra as séries da semana em cada músculo e o que ficou para trás.' },
            boss: { title: 'Derrote chefes com os amigos', text: 'Um chefe novo por semana. Cada treino do grupo tira vida dele.' },
            pact: { title: 'Façam um pacto', text: 'Combinem uma meta semanal e vejam quem está cumprindo.' },
            skills: { title: 'Desbloqueie skills de calistenia', text: 'Do primeiro pull-up ao muscle up, com uma trilha de etapas para cada movimento.' },
            cards: { title: 'Monte o card que é a sua cara', text: 'Temas, bordas e títulos que você conquista treinando.' },
            run: { title: 'Corrida e dieta também contam', text: 'Importe corridas do Health Connect e registre refeições e macros.' },
        },
        themesTitle: 'Mude a cara do app inteiro',
        themesText: 'São 24 temas, vários deles animados. Libere treinando, na loja ou no passe do mês.',
        demoTitle: 'Experimente antes de instalar',
        faqTitle: 'Dúvidas rápidas',
        faq: [
            { q: 'A Play Store diz que o app não existe. E agora?', a: 'Isso aparece para quem ainda não concluiu os passos 1 e 2, ou está com outra conta Google na Play Store. Confira a conta, espere alguns minutos e tente de novo.' },
            { q: 'O grupo diz que não tenho permissão.', a: 'Você provavelmente está sem conta Google aberta no navegador. Entre na sua conta e abra o link outra vez.' },
            { q: 'Tem para iPhone?', a: 'Chega em breve. Por enquanto, os testes são no Android.' },
            { q: 'Como eu mando um problema ou uma ideia?', a: 'Dentro do app, em Comunidade, ou no formulário abaixo.' },
        ],
        linkJoin: 'Entrar na fase de testes',
    },
    en: {
        headline: ['Train.', 'Rank up.'],
        lead: 'Every set turns into power. Log workouts, runs and meals, watch yourself improve and take on bosses with friends.',
        join: 'Join the test', preview: 'Play with the preview', about: 'See the app', facts: ['Android', 'Free', 'No ads'],
        shotRank: 'STZ Gym rank screen with level, power and attributes',
        shotBoss: 'STZ Gym weekly boss screen',
        inviteTitle: 'Join the test phase',
        inviteText: 'Three steps, in this order. Use the same Google account as the Play Store on your phone for all of them.',
        steps: [
            { title: 'Join the group', text: 'Signed in to Google in your browser, tap Join group.', action: 'Open the group' },
            { title: 'Accept the invite', text: 'On the Google Play page, confirm you want to be a tester.', action: 'Accept the invite' },
            { title: 'Install the app', text: 'Get it from the Play Store. Access can take a few minutes.', action: 'Open in Play Store' },
        ],
        founderTitle: 'Testers become Founders',
        founderText: 'Connect your Google account in the app and finish 3 workouts, or send a suggestion in Community, before launch. You get the Founder title, a numbered star on your card and an exclusive animated theme.',
        stayTitle: 'Stay for 14 days',
        stayText: 'Google only allows the launch once testers have been opted in for 14 days in a row. If you can, please don’t leave the test before that.',
        showcaseTitle: 'What you can test today',
        showcase: {
            muscles: { title: 'See what you trained', text: 'The body map shows this week’s sets for each muscle, and what you left behind.' },
            boss: { title: 'Beat bosses with friends', text: 'A new boss every week. Each workout from your party takes its health down.' },
            pact: { title: 'Make a pact', text: 'Agree on a weekly goal and see who is keeping up.' },
            skills: { title: 'Unlock calisthenics skills', text: 'From your first pull-up to the muscle up, with a path of steps for each move.' },
            cards: { title: 'Build a card that looks like you', text: 'Themes, borders and titles you earn by training.' },
            run: { title: 'Runs and meals count too', text: 'Import runs from Health Connect and log meals and macros.' },
        },
        themesTitle: 'Change the look of the whole app',
        themesText: 'There are 24 themes, several of them animated. Unlock them by training, in the shop or with the monthly pass.',
        demoTitle: 'Try it before you install',
        faqTitle: 'Quick answers',
        faq: [
            { q: 'The Play Store says the app doesn’t exist. What now?', a: 'That shows up if steps 1 and 2 aren’t done yet, or if the Play Store is using another Google account. Check the account, wait a few minutes and try again.' },
            { q: 'The group says I don’t have permission.', a: 'You are probably not signed in to Google in your browser. Sign in and open the link again.' },
            { q: 'Is there an iPhone version?', a: 'Coming soon. For now, testing is on Android.' },
            { q: 'How do I report a problem or share an idea?', a: 'In the app, under Community, or with the form below.' },
        ],
        linkJoin: 'Join the test phase',
    },
    es: {
        headline: ['Entrena.', 'Sube de rango.'],
        lead: 'Cada serie se convierte en poder. Registra entrenos, carreras y comidas, sigue tu evolución y enfréntate a jefes con tus amigos.',
        join: 'Quiero probarla', preview: 'Usar la vista previa', about: 'Conocer la app', facts: ['Android', 'Gratis', 'Sin anuncios'],
        shotRank: 'Pantalla de rango de STZ Gym con nivel, poder y atributos',
        shotBoss: 'Pantalla del jefe de la semana en STZ Gym',
        inviteTitle: 'Únete a la fase de pruebas',
        inviteText: 'Son tres pasos, en este orden. Usa en todos la misma cuenta de Google de la Play Store de tu móvil.',
        steps: [
            { title: 'Únete al grupo', text: 'Con tu cuenta de Google abierta en el navegador, toca Unirse al grupo.', action: 'Abrir el grupo' },
            { title: 'Acepta la invitación', text: 'En la página de Google Play, confirma que quieres ser tester.', action: 'Aceptar la invitación' },
            { title: 'Instala la app', text: 'Descárgala desde la Play Store. El acceso puede tardar unos minutos.', action: 'Abrir en Play Store' },
        ],
        founderTitle: 'Quien prueba se vuelve Fundador',
        founderText: 'Conecta tu cuenta de Google en la app y completa 3 entrenos, o envía una sugerencia en Comunidad, antes del lanzamiento. Ganas el título de Fundador, una estrella numerada en tu tarjeta y un tema animado exclusivo.',
        stayTitle: 'Quédate 14 días',
        stayText: 'Google solo permite el lanzamiento con testers inscritos durante 14 días seguidos. Si puedes, no salgas de la prueba antes.',
        showcaseTitle: 'Lo que ya puedes probar',
        showcase: {
            muscles: { title: 'Mira lo que entrenaste', text: 'El mapa del cuerpo muestra las series de la semana en cada músculo y lo que quedó pendiente.' },
            boss: { title: 'Derrota jefes con tus amigos', text: 'Un jefe nuevo cada semana. Cada entreno del grupo le quita vida.' },
            pact: { title: 'Hagan un pacto', text: 'Acuerden una meta semanal y vean quién la está cumpliendo.' },
            skills: { title: 'Desbloquea skills de calistenia', text: 'De la primera dominada al muscle up, con una ruta de etapas para cada movimiento.' },
            cards: { title: 'Crea una tarjeta con tu estilo', text: 'Temas, marcos y títulos que ganas entrenando.' },
            run: { title: 'Correr y comer también cuentan', text: 'Importa carreras desde Health Connect y registra comidas y macros.' },
        },
        themesTitle: 'Cambia el aspecto de toda la app',
        themesText: 'Hay 24 temas, varios de ellos animados. Desbloquéalos entrenando, en la tienda o con el pase del mes.',
        demoTitle: 'Pruébala antes de instalar',
        faqTitle: 'Dudas rápidas',
        faq: [
            { q: 'La Play Store dice que la app no existe. ¿Qué hago?', a: 'Aparece si aún no completaste los pasos 1 y 2, o si la Play Store usa otra cuenta de Google. Revisa la cuenta, espera unos minutos e inténtalo de nuevo.' },
            { q: 'El grupo dice que no tengo permiso.', a: 'Probablemente no iniciaste sesión en Google en el navegador. Inicia sesión y abre el enlace otra vez.' },
            { q: '¿Hay versión para iPhone?', a: 'Llegará pronto. Por ahora, las pruebas son en Android.' },
            { q: '¿Cómo informo de un problema o comparto una idea?', a: 'Dentro de la app, en Comunidad, o con el formulario de abajo.' },
        ],
        linkJoin: 'Unirme a la fase de pruebas',
    },
    fr: {
        headline: ['Entraînez-vous.', 'Montez en rang.'],
        lead: 'Chaque série devient de la puissance. Notez séances, courses et repas, suivez vos progrès et affrontez des boss entre amis.',
        join: 'Je veux tester', preview: 'Essayer l’aperçu', about: 'Découvrir l’app', facts: ['Android', 'Gratuit', 'Sans publicité'],
        shotRank: 'Écran de rang de STZ Gym avec niveau, puissance et attributs',
        shotBoss: 'Écran du boss de la semaine dans STZ Gym',
        inviteTitle: 'Rejoignez la phase de test',
        inviteText: 'Trois étapes, dans cet ordre. Utilisez partout le compte Google du Play Store de votre téléphone.',
        steps: [
            { title: 'Rejoignez le groupe', text: 'Connecté à Google dans le navigateur, touchez Rejoindre le groupe.', action: 'Ouvrir le groupe' },
            { title: 'Acceptez l’invitation', text: 'Sur la page Google Play, confirmez que vous voulez être testeur.', action: 'Accepter l’invitation' },
            { title: 'Installez l’app', text: 'Téléchargez-la sur le Play Store. L’accès peut prendre quelques minutes.', action: 'Ouvrir le Play Store' },
        ],
        founderTitle: 'Les testeurs deviennent Fondateurs',
        founderText: 'Connectez votre compte Google dans l’app et terminez 3 séances, ou envoyez une suggestion dans Communauté, avant le lancement. Vous gagnez le titre Fondateur, une étoile numérotée sur votre carte et un thème animé exclusif.',
        stayTitle: 'Restez 14 jours',
        stayText: 'Google n’autorise le lancement qu’avec des testeurs inscrits 14 jours d’affilée. Si possible, ne quittez pas le test avant.',
        showcaseTitle: 'Ce que vous pouvez déjà tester',
        showcase: {
            muscles: { title: 'Voyez ce que vous avez travaillé', text: 'La carte du corps montre les séries de la semaine par muscle, et ce qui reste à travailler.' },
            boss: { title: 'Battez des boss entre amis', text: 'Un nouveau boss chaque semaine. Chaque séance du groupe lui retire de la vie.' },
            pact: { title: 'Faites un pacte', text: 'Fixez un objectif hebdomadaire et voyez qui le respecte.' },
            skills: { title: 'Débloquez des skills de callisthénie', text: 'De la première traction au muscle up, avec un parcours d’étapes par mouvement.' },
            cards: { title: 'Créez une carte à votre image', text: 'Thèmes, cadres et titres à gagner en vous entraînant.' },
            run: { title: 'Course et repas comptent aussi', text: 'Importez vos courses depuis Health Connect et notez repas et macros.' },
        },
        themesTitle: 'Changez le look de toute l’app',
        themesText: '24 thèmes, dont plusieurs animés. Débloquez-les en vous entraînant, en boutique ou avec le pass du mois.',
        demoTitle: 'Essayez avant d’installer',
        faqTitle: 'Questions rapides',
        faq: [
            { q: 'Le Play Store dit que l’app n’existe pas. Que faire ?', a: 'Cela arrive si les étapes 1 et 2 ne sont pas terminées, ou si le Play Store utilise un autre compte Google. Vérifiez le compte, attendez quelques minutes et réessayez.' },
            { q: 'Le groupe dit que je n’ai pas l’autorisation.', a: 'Vous n’êtes sans doute pas connecté à Google dans le navigateur. Connectez-vous et rouvrez le lien.' },
            { q: 'Existe-t-il une version iPhone ?', a: 'Elle arrive bientôt. Pour le moment, les tests se font sur Android.' },
            { q: 'Comment signaler un problème ou proposer une idée ?', a: 'Dans l’app, sous Communauté, ou avec le formulaire ci-dessous.' },
        ],
        linkJoin: 'Rejoindre la phase de test',
    },
    de: {
        headline: ['Trainiere.', 'Steig im Rang auf.'],
        lead: 'Jeder Satz wird zu Power. Tracke Workouts, Läufe und Mahlzeiten, verfolge deinen Fortschritt und besiege Bosse mit Freunden.',
        join: 'Ich will testen', preview: 'Vorschau ausprobieren', about: 'App ansehen', facts: ['Android', 'Kostenlos', 'Ohne Werbung'],
        shotRank: 'Rang-Bildschirm von STZ Gym mit Level, Power und Attributen',
        shotBoss: 'Wochenboss-Bildschirm von STZ Gym',
        inviteTitle: 'Mach bei der Testphase mit',
        inviteText: 'Drei Schritte, in dieser Reihenfolge. Nutze überall das Google-Konto aus dem Play Store deines Handys.',
        steps: [
            { title: 'Tritt der Gruppe bei', text: 'Melde dich im Browser bei Google an und tippe auf Gruppe beitreten.', action: 'Gruppe öffnen' },
            { title: 'Nimm die Einladung an', text: 'Bestätige auf der Google-Play-Seite, dass du testen willst.', action: 'Einladung annehmen' },
            { title: 'Installiere die App', text: 'Lade sie im Play Store. Die Freigabe kann ein paar Minuten dauern.', action: 'Im Play Store öffnen' },
        ],
        founderTitle: 'Wer testet, wird Gründer',
        founderText: 'Verbinde dein Google-Konto in der App und schließe vor dem Start 3 Workouts ab oder sende einen Vorschlag in der Community. Du bekommst den Gründer-Titel, einen nummerierten Stern auf deiner Karte und ein exklusives animiertes Theme.',
        stayTitle: 'Bleib 14 Tage dabei',
        stayText: 'Google erlaubt den Start erst, wenn Tester 14 Tage am Stück angemeldet waren. Bleib bitte möglichst so lange im Test.',
        showcaseTitle: 'Das kannst du schon testen',
        showcase: {
            muscles: { title: 'Sieh, was du trainiert hast', text: 'Die Körperkarte zeigt die Sätze der Woche pro Muskel und was zu kurz kam.' },
            boss: { title: 'Besiege Bosse mit Freunden', text: 'Jede Woche ein neuer Boss. Jedes Workout der Gruppe kostet ihn Leben.' },
            pact: { title: 'Schließt einen Pakt', text: 'Einigt euch auf ein Wochenziel und seht, wer dranbleibt.' },
            skills: { title: 'Schalte Calisthenics-Skills frei', text: 'Vom ersten Klimmzug bis zum Muscle-up, mit einem Pfad aus Etappen für jede Übung.' },
            cards: { title: 'Gestalte deine eigene Karte', text: 'Themes, Rahmen und Titel, die du dir ertrainierst.' },
            run: { title: 'Laufen und Essen zählen auch', text: 'Importiere Läufe aus Health Connect und erfasse Mahlzeiten und Makros.' },
        },
        themesTitle: 'Verändere den Look der ganzen App',
        themesText: '24 Themes, mehrere davon animiert. Schalte sie durch Training, im Shop oder mit dem Monatspass frei.',
        demoTitle: 'Probier es vor der Installation',
        faqTitle: 'Kurze Antworten',
        faq: [
            { q: 'Der Play Store findet die App nicht. Was nun?', a: 'Das passiert, wenn Schritt 1 und 2 noch fehlen oder der Play Store ein anderes Google-Konto nutzt. Prüfe das Konto, warte ein paar Minuten und versuch es erneut.' },
            { q: 'Die Gruppe sagt, mir fehlt die Berechtigung.', a: 'Wahrscheinlich bist du im Browser nicht bei Google angemeldet. Melde dich an und öffne den Link noch einmal.' },
            { q: 'Gibt es eine iPhone-Version?', a: 'Sie kommt bald. Vorerst läuft der Test auf Android.' },
            { q: 'Wie melde ich ein Problem oder eine Idee?', a: 'In der App unter Community oder über das Formular unten.' },
        ],
        linkJoin: 'An der Testphase teilnehmen',
    },
    it: {
        headline: ['Allenati.', 'Sali di rango.'],
        lead: 'Ogni serie diventa potenza. Registra allenamenti, corse e pasti, segui i tuoi progressi e affronta i boss con gli amici.',
        join: 'Voglio provarla', preview: 'Prova l’anteprima', about: 'Scopri l’app', facts: ['Android', 'Gratis', 'Senza pubblicità'],
        shotRank: 'Schermata del rango di STZ Gym con livello, potenza e attributi',
        shotBoss: 'Schermata del boss della settimana in STZ Gym',
        inviteTitle: 'Entra nella fase di test',
        inviteText: 'Tre passaggi, in quest’ordine. Usa sempre l’account Google del Play Store del tuo telefono. L’app non è ancora in italiano: per ora si usa in inglese.',
        steps: [
            { title: 'Entra nel gruppo', text: 'Con l’account Google aperto nel browser, tocca Iscriviti al gruppo.', action: 'Apri il gruppo' },
            { title: 'Accetta l’invito', text: 'Nella pagina di Google Play, conferma che vuoi fare da tester.', action: 'Accetta l’invito' },
            { title: 'Installa l’app', text: 'Scaricala dal Play Store. L’accesso può richiedere qualche minuto.', action: 'Apri nel Play Store' },
        ],
        founderTitle: 'Chi prova diventa Fondatore',
        founderText: 'Collega il tuo account Google nell’app e completa 3 allenamenti, o invia un suggerimento nella Community, prima del lancio. Ricevi il titolo di Fondatore, una stella numerata sulla tua carta e un tema animato esclusivo.',
        stayTitle: 'Resta per 14 giorni',
        stayText: 'Google consente il lancio solo con tester iscritti per 14 giorni di fila. Se puoi, non uscire dal test prima.',
        showcaseTitle: 'Cosa puoi già provare',
        showcase: {
            muscles: { title: 'Guarda cosa hai allenato', text: 'La mappa del corpo mostra le serie della settimana per ogni muscolo e cosa hai trascurato.' },
            boss: { title: 'Sconfiggi i boss con gli amici', text: 'Un nuovo boss ogni settimana. Ogni allenamento del gruppo gli toglie vita.' },
            pact: { title: 'Fate un patto', text: 'Scegliete un obiettivo settimanale e guardate chi lo rispetta.' },
            skills: { title: 'Sblocca le skill di calisthenics', text: 'Dalla prima trazione al muscle up, con un percorso a tappe per ogni movimento.' },
            cards: { title: 'Crea una carta che ti somiglia', text: 'Temi, cornici e titoli da guadagnare allenandoti.' },
            run: { title: 'Contano anche corsa e pasti', text: 'Importa le corse da Health Connect e registra pasti e macro.' },
        },
        themesTitle: 'Cambia l’aspetto di tutta l’app',
        themesText: 'Ci sono 24 temi, molti animati. Sbloccali allenandoti, nel negozio o con il pass del mese.',
        demoTitle: 'Provala prima di installarla',
        faqTitle: 'Risposte rapide',
        faq: [
            { q: 'Il Play Store dice che l’app non esiste. Che faccio?', a: 'Succede se mancano i passaggi 1 e 2 o se il Play Store usa un altro account Google. Controlla l’account, aspetta qualche minuto e riprova.' },
            { q: 'Il gruppo dice che non ho l’autorizzazione.', a: 'Probabilmente non hai effettuato l’accesso a Google nel browser. Accedi e riapri il link.' },
            { q: 'C’è una versione per iPhone?', a: 'Arriva presto. Per ora i test sono su Android.' },
            { q: 'Come segnalo un problema o un’idea?', a: 'Nell’app, in Community, oppure con il modulo qui sotto.' },
        ],
        linkJoin: 'Entra nella fase di test',
    },
};

export const getGymBetaCopy = (locale) => {
    const copy = betaCopy[locale] || betaCopy.pt;
    return { ...copy, steps: copy.steps.map((step, index) => ({ ...step, url: STEP_URLS[index] })) };
};
