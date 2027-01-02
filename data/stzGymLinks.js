/**
 * STZ Gym — páginas dos links que o app compartilha (stzlabs.com/gym/<tipo>/<id>).
 * Com o app instalado o Android abre o app direto (App Links); sem ele, a pessoa
 * vê uma destas páginas, que explica o link e leva para a Play.
 *
 * Os padrões abaixo espelham `lib/services/invite_links.dart` do app: só um id
 * bem formado ganha página; o resto segue para a página geral do STZ Gym.
 */

import { DEFAULT_LOCALE } from '../lib/i18n';

export const GYM_PACKAGE = 'com.stzlabs.gym';
export const GYM_PLAY_URL = `https://play.google.com/store/apps/details?id=${GYM_PACKAGE}`;

/** Enquanto o app estiver em teste fechado, a página avisa que só testadores instalam. */
export const GYM_CLOSED_TEST = true;

/** Segmento da URL → tipo de link. */
export const GYM_LINK_KINDS = {
    u: 'friend',
    c: 'challenge',
    f: 'plan',
    p: 'coach',
    t: 'coachProfile',
};

const USERNAME = /^[a-z0-9_.]{3,20}$/;
const CODE = /^[A-Za-z0-9]{8}$/;
const CHALLENGE_CODE = /^[A-Za-z0-9]{4,16}$/;

/** Mesmas regras do @ no app (UsernameRules): sem ponto/_ nas pontas, sem "..". */
const normalizeUsername = (raw) => {
    const username = raw.trim().replace(/^@+/, '').toLowerCase();
    const ok = USERNAME.test(username)
        && !/^[._]/.test(username)
        && !/[._]$/.test(username)
        && !username.includes('..');
    return ok ? username : null;
};

/**
 * Id normalizado de um link do app, ou null quando o tipo ou o id não valem.
 * `segment` é a letra da URL (u, c, f, p, t).
 */
export function parseGymLinkId(segment, raw) {
    if (typeof raw !== 'string') return null;
    let value;
    try {
        value = decodeURIComponent(raw);
    } catch {
        return null;
    }
    switch (segment) {
        case 'u':
        case 't':
            return normalizeUsername(value);
        case 'c': {
            const code = value.trim().toUpperCase();
            return CHALLENGE_CODE.test(code) ? code : null;
        }
        case 'f':
        case 'p': {
            const code = value.trim();
            return CODE.test(code) ? code : null;
        }
        default:
            return null;
    }
}

/**
 * Ids de mentira das páginas-modelo, uma por tipo e idioma, geradas no build. Na Cloudflare o Worker pega o modelo
 * pronto e troca este texto pelo id do link: montar a página a cada visita não cabe no plano grátis.
 */
export const GYM_LINK_TEMPLATES = { u: 'stz.modelo.link', c: 'STZMODELOLINK', f: 'ZqModL9x', p: 'ZqModL9x', t: 'stz.modelo.link' };

/** Imagem da prévia no WhatsApp e afins: uma por tipo e idioma, feita por scripts/gym-capas.mjs. O nome vai no título. */
export const gymLinkCover = (locale, segment) => ({ url: `/images/gym/links/${segment}-${locale}.png`, width: 1200, height: 630, alt: 'STZ Gym' });

/** Como o id aparece na página: @ para pessoas, o código como está. */
export const displayGymLinkId = (segment, id) => (segment === 'u' || segment === 't' ? `@${id}` : id);

/** Endereço público do link, o mesmo que o app compartilha. */
export const gymLinkUrl = (segment, id) => `https://stzlabs.com/gym/${segment}/${id}`;

/**
 * Abre o app no Android mesmo quando o navegador já mostrou a página (link
 * digitado, navegador embutido do WhatsApp/Instagram). Sem o app, o Chrome
 * segue para a Play.
 */
export const gymIntentUrl = (segment, id) => (
    `intent://stzlabs.com/gym/${segment}/${id}#Intent;scheme=https;package=${GYM_PACKAGE};`
    + `S.browser_fallback_url=${encodeURIComponent(GYM_PLAY_URL)};end`
);

const pt = {
    play: 'Baixar na Google Play',
    openApp: 'Já tenho o app: abrir',
    stepsTitle: 'Como abrir',
    codeLabel: 'Código',
    closedTest: 'O STZ Gym está em teste fechado. Para instalar pela Play, entre antes na fase de testes.',
    about: 'Conhecer o STZ Gym',
    installStep: 'Instale o STZ Gym pela Google Play e entre com a sua conta.',
    friend: {
        kicker: 'Convite de amizade',
        title: '{id} te chamou para treinar no STZ Gym',
        text: 'No STZ Gym vocês viram amigos, acompanham o progresso um do outro e podem se desafiar.',
        step: 'Volte aqui e toque no link de novo: o app abre com {id} pronto para adicionar.',
        metaTitle: '{id} te chamou para treinar — STZ Gym',
        metaDescription: 'Adicione {id} como amigo no STZ Gym, o app de academia gamificado da STZ Labs.',
    },
    challenge: {
        kicker: 'Desafio',
        title: 'Você foi chamado para um desafio no STZ Gym',
        text: 'Desafios reúnem até 50 pessoas por alguns dias: dá para disputar o ranking ou somar com o grupo até uma meta de treinos ou km.',
        step: 'Volte aqui e toque no link de novo para entrar no desafio pelo app.',
        metaTitle: 'Entre no desafio — STZ Gym',
        metaDescription: 'Você foi chamado para um desafio no STZ Gym. Entre pelo app e treine com o grupo.',
    },
    plan: {
        kicker: 'Ficha de treino',
        title: 'Compartilharam uma ficha de treino com você',
        text: 'Abra no STZ Gym para ver os dias e os exercícios e importar a ficha para o seu treino.',
        step: 'Volte aqui e toque no link de novo: o app abre a ficha para você importar.',
        metaTitle: 'Ficha de treino compartilhada — STZ Gym',
        metaDescription: 'Uma ficha de treino foi compartilhada com você. Abra no STZ Gym para ver e importar.',
    },
    coach: {
        kicker: 'Convite do personal',
        title: 'Seu personal te convidou para o STZ Gym',
        text: 'Com o app, você recebe as fichas do seu personal, treina com toda a gamificação e o personal acompanha a sua evolução.',
        step: 'Volte aqui e toque no link de novo para aceitar o convite pelo app.',
        metaTitle: 'Convite do seu personal — STZ Gym',
        metaDescription: 'Seu personal te convidou para treinar com ele no STZ Gym.',
    },
    coachProfile: {
        kicker: 'Personal',
        title: 'Conheça o personal {id} no STZ Gym',
        text: 'No app você vê o perfil, as fichas publicadas e pode pedir para treinar com este personal.',
        step: 'Volte aqui e toque no link de novo para ver o perfil de {id} no app.',
        metaTitle: 'Personal {id} — STZ Gym',
        metaDescription: 'Veja o perfil do personal {id} no STZ Gym, o app de academia da STZ Labs.',
    },
};

const en = {
    play: 'Get it on Google Play',
    openApp: 'I have the app: open it',
    stepsTitle: 'How to open it',
    codeLabel: 'Code',
    closedTest: 'STZ Gym is in a closed test. To install it from Google Play, join the test first.',
    about: 'About STZ Gym',
    installStep: 'Install STZ Gym from Google Play and sign in.',
    friend: {
        kicker: 'Friend invite',
        title: '{id} invited you to train on STZ Gym',
        text: 'On STZ Gym you become friends, follow each other’s progress and can challenge each other.',
        step: 'Come back and tap the link again: the app opens with {id} ready to add.',
        metaTitle: '{id} invited you to train — STZ Gym',
        metaDescription: 'Add {id} as a friend on STZ Gym, the gamified gym app by STZ Labs.',
    },
    challenge: {
        kicker: 'Challenge',
        title: 'You were invited to a challenge on STZ Gym',
        text: 'Challenges bring up to 50 people together for a few days: compete on the leaderboard or add up as a group toward a workout or km goal.',
        step: 'Come back and tap the link again to join the challenge in the app.',
        metaTitle: 'Join the challenge — STZ Gym',
        metaDescription: 'You were invited to a challenge on STZ Gym. Join in the app and train with the group.',
    },
    plan: {
        kicker: 'Workout plan',
        title: 'Someone shared a workout plan with you',
        text: 'Open it in STZ Gym to see the days and exercises and import the plan into your training.',
        step: 'Come back and tap the link again: the app opens the plan for you to import.',
        metaTitle: 'Shared workout plan — STZ Gym',
        metaDescription: 'A workout plan was shared with you. Open it in STZ Gym to see and import it.',
    },
    coach: {
        kicker: 'Coach invite',
        title: 'Your coach invited you to STZ Gym',
        text: 'With the app you get your coach’s plans, train with all the gamification, and your coach follows your progress.',
        step: 'Come back and tap the link again to accept the invite in the app.',
        metaTitle: 'Invite from your coach — STZ Gym',
        metaDescription: 'Your coach invited you to train together on STZ Gym.',
    },
    coachProfile: {
        kicker: 'Coach',
        title: 'Meet coach {id} on STZ Gym',
        text: 'In the app you can see the profile and published plans, and ask to train with this coach.',
        step: 'Come back and tap the link again to see {id}’s profile in the app.',
        metaTitle: 'Coach {id} — STZ Gym',
        metaDescription: 'See coach {id}’s profile on STZ Gym, the gym app by STZ Labs.',
    },
};

const es = {
    play: 'Disponible en Google Play',
    openApp: 'Ya tengo la app: abrir',
    stepsTitle: 'Cómo abrirlo',
    codeLabel: 'Código',
    closedTest: 'STZ Gym está en prueba cerrada. Para instalarla desde Google Play, únete antes a la fase de pruebas.',
    about: 'Conocer STZ Gym',
    installStep: 'Instala STZ Gym desde Google Play e inicia sesión.',
    friend: {
        kicker: 'Invitación de amistad',
        title: '{id} te invitó a entrenar en STZ Gym',
        text: 'En STZ Gym se hacen amigos, siguen el progreso del otro y pueden desafiarse.',
        step: 'Vuelve aquí y toca el enlace otra vez: la app se abre con {id} listo para agregar.',
        metaTitle: '{id} te invitó a entrenar — STZ Gym',
        metaDescription: 'Agrega a {id} como amigo en STZ Gym, la app de gimnasio gamificada de STZ Labs.',
    },
    challenge: {
        kicker: 'Desafío',
        title: 'Te invitaron a un desafío en STZ Gym',
        text: 'Los desafíos reúnen hasta 50 personas durante algunos días: compitan en el ranking o sumen en grupo hasta una meta de entrenos o km.',
        step: 'Vuelve aquí y toca el enlace otra vez para unirte al desafío en la app.',
        metaTitle: 'Únete al desafío — STZ Gym',
        metaDescription: 'Te invitaron a un desafío en STZ Gym. Únete en la app y entrena con el grupo.',
    },
    plan: {
        kicker: 'Rutina de entrenamiento',
        title: 'Compartieron una rutina de entrenamiento contigo',
        text: 'Ábrela en STZ Gym para ver los días y los ejercicios e importar la rutina a tu entrenamiento.',
        step: 'Vuelve aquí y toca el enlace otra vez: la app abre la rutina para que la importes.',
        metaTitle: 'Rutina compartida — STZ Gym',
        metaDescription: 'Compartieron una rutina de entrenamiento contigo. Ábrela en STZ Gym para verla e importarla.',
    },
    coach: {
        kicker: 'Invitación del entrenador',
        title: 'Tu entrenador te invitó a STZ Gym',
        text: 'Con la app recibes las rutinas de tu entrenador, entrenas con toda la gamificación y tu entrenador sigue tu evolución.',
        step: 'Vuelve aquí y toca el enlace otra vez para aceptar la invitación en la app.',
        metaTitle: 'Invitación de tu entrenador — STZ Gym',
        metaDescription: 'Tu entrenador te invitó a entrenar juntos en STZ Gym.',
    },
    coachProfile: {
        kicker: 'Entrenador',
        title: 'Conoce al entrenador {id} en STZ Gym',
        text: 'En la app ves el perfil y las rutinas publicadas, y puedes pedir entrenar con este entrenador.',
        step: 'Vuelve aquí y toca el enlace otra vez para ver el perfil de {id} en la app.',
        metaTitle: 'Entrenador {id} — STZ Gym',
        metaDescription: 'Mira el perfil del entrenador {id} en STZ Gym, la app de gimnasio de STZ Labs.',
    },
};

const fr = {
    play: 'Disponible sur Google Play',
    openApp: 'J’ai déjà l’app : ouvrir',
    stepsTitle: 'Comment l’ouvrir',
    codeLabel: 'Code',
    closedTest: 'STZ Gym est en test fermé. Pour l’installer depuis Google Play, rejoignez d’abord la phase de test.',
    about: 'Découvrir STZ Gym',
    installStep: 'Installez STZ Gym depuis Google Play et connectez-vous.',
    friend: {
        kicker: 'Invitation d’ami',
        title: '{id} vous invite à vous entraîner sur STZ Gym',
        text: 'Sur STZ Gym, vous devenez amis, suivez vos progrès mutuels et pouvez vous lancer des défis.',
        step: 'Revenez ici et touchez à nouveau le lien : l’app s’ouvre avec {id} prêt à être ajouté.',
        metaTitle: '{id} vous invite à vous entraîner — STZ Gym',
        metaDescription: 'Ajoutez {id} en ami sur STZ Gym, l’app de salle gamifiée de STZ Labs.',
    },
    challenge: {
        kicker: 'Défi',
        title: 'Vous êtes invité à un défi sur STZ Gym',
        text: 'Les défis réunissent jusqu’à 50 personnes pendant quelques jours : affrontez-vous au classement ou cumulez en groupe vers un objectif de séances ou de km.',
        step: 'Revenez ici et touchez à nouveau le lien pour rejoindre le défi dans l’app.',
        metaTitle: 'Rejoindre le défi — STZ Gym',
        metaDescription: 'Vous êtes invité à un défi sur STZ Gym. Rejoignez-le dans l’app et entraînez-vous avec le groupe.',
    },
    plan: {
        kicker: 'Programme d’entraînement',
        title: 'On a partagé un programme d’entraînement avec vous',
        text: 'Ouvrez-le dans STZ Gym pour voir les jours et les exercices et importer le programme dans votre entraînement.',
        step: 'Revenez ici et touchez à nouveau le lien : l’app ouvre le programme pour que vous l’importiez.',
        metaTitle: 'Programme partagé — STZ Gym',
        metaDescription: 'Un programme d’entraînement a été partagé avec vous. Ouvrez-le dans STZ Gym pour le voir et l’importer.',
    },
    coach: {
        kicker: 'Invitation du coach',
        title: 'Votre coach vous invite sur STZ Gym',
        text: 'Avec l’app, vous recevez les programmes de votre coach, vous vous entraînez avec toute la gamification et votre coach suit vos progrès.',
        step: 'Revenez ici et touchez à nouveau le lien pour accepter l’invitation dans l’app.',
        metaTitle: 'Invitation de votre coach — STZ Gym',
        metaDescription: 'Votre coach vous invite à vous entraîner ensemble sur STZ Gym.',
    },
    coachProfile: {
        kicker: 'Coach',
        title: 'Découvrez le coach {id} sur STZ Gym',
        text: 'Dans l’app, vous voyez le profil et les programmes publiés, et pouvez demander à vous entraîner avec ce coach.',
        step: 'Revenez ici et touchez à nouveau le lien pour voir le profil de {id} dans l’app.',
        metaTitle: 'Coach {id} — STZ Gym',
        metaDescription: 'Voyez le profil du coach {id} sur STZ Gym, l’app de salle de STZ Labs.',
    },
};

const de = {
    play: 'Jetzt bei Google Play',
    openApp: 'Ich habe die App: öffnen',
    stepsTitle: 'So öffnest du den Link',
    codeLabel: 'Code',
    closedTest: 'STZ Gym ist im geschlossenen Test. Um die App bei Google Play zu installieren, nimm zuerst an der Testphase teil.',
    about: 'STZ Gym entdecken',
    installStep: 'Installiere STZ Gym bei Google Play und melde dich an.',
    friend: {
        kicker: 'Freundschaftseinladung',
        title: '{id} lädt dich zum Training bei STZ Gym ein',
        text: 'Bei STZ Gym werdet ihr Freunde, verfolgt gegenseitig euren Fortschritt und könnt euch herausfordern.',
        step: 'Komm zurück und tippe den Link erneut an: Die App öffnet sich mit {id}, bereit zum Hinzufügen.',
        metaTitle: '{id} lädt dich zum Training ein — STZ Gym',
        metaDescription: 'Füge {id} bei STZ Gym als Freund hinzu, der gamifizierten Gym-App von STZ Labs.',
    },
    challenge: {
        kicker: 'Challenge',
        title: 'Du wurdest zu einer Challenge bei STZ Gym eingeladen',
        text: 'Challenges bringen bis zu 50 Personen für ein paar Tage zusammen: Tretet in der Rangliste an oder sammelt als Gruppe Trainings oder Kilometer für ein Ziel.',
        step: 'Komm zurück und tippe den Link erneut an, um der Challenge in der App beizutreten.',
        metaTitle: 'Tritt der Challenge bei — STZ Gym',
        metaDescription: 'Du wurdest zu einer Challenge bei STZ Gym eingeladen. Tritt in der App bei und trainiere mit der Gruppe.',
    },
    plan: {
        kicker: 'Trainingsplan',
        title: 'Jemand hat einen Trainingsplan mit dir geteilt',
        text: 'Öffne ihn in STZ Gym, um Tage und Übungen zu sehen und den Plan in dein Training zu importieren.',
        step: 'Komm zurück und tippe den Link erneut an: Die App öffnet den Plan zum Importieren.',
        metaTitle: 'Geteilter Trainingsplan — STZ Gym',
        metaDescription: 'Ein Trainingsplan wurde mit dir geteilt. Öffne ihn in STZ Gym, um ihn anzusehen und zu importieren.',
    },
    coach: {
        kicker: 'Einladung vom Coach',
        title: 'Dein Coach hat dich zu STZ Gym eingeladen',
        text: 'Mit der App bekommst du die Pläne deines Coaches, trainierst mit der ganzen Gamification und dein Coach verfolgt deinen Fortschritt.',
        step: 'Komm zurück und tippe den Link erneut an, um die Einladung in der App anzunehmen.',
        metaTitle: 'Einladung von deinem Coach — STZ Gym',
        metaDescription: 'Dein Coach hat dich eingeladen, gemeinsam bei STZ Gym zu trainieren.',
    },
    coachProfile: {
        kicker: 'Coach',
        title: 'Lerne Coach {id} bei STZ Gym kennen',
        text: 'In der App siehst du das Profil und die veröffentlichten Pläne und kannst anfragen, mit diesem Coach zu trainieren.',
        step: 'Komm zurück und tippe den Link erneut an, um das Profil von {id} in der App zu sehen.',
        metaTitle: 'Coach {id} — STZ Gym',
        metaDescription: 'Sieh dir das Profil von Coach {id} bei STZ Gym an, der Gym-App von STZ Labs.',
    },
};

const it = {
    play: 'Disponibile su Google Play',
    openApp: 'Ho già l’app: apri',
    stepsTitle: 'Come aprirlo',
    codeLabel: 'Codice',
    closedTest: 'STZ Gym è in test chiuso. Per installarla da Google Play, entra prima nella fase di test.',
    about: 'Scopri STZ Gym',
    installStep: 'Installa STZ Gym da Google Play e accedi.',
    friend: {
        kicker: 'Invito di amicizia',
        title: '{id} ti ha invitato ad allenarti su STZ Gym',
        text: 'Su STZ Gym diventate amici, seguite i progressi l’uno dell’altro e potete sfidarvi.',
        step: 'Torna qui e tocca di nuovo il link: l’app si apre con {id} pronto da aggiungere.',
        metaTitle: '{id} ti ha invitato ad allenarti — STZ Gym',
        metaDescription: 'Aggiungi {id} come amico su STZ Gym, l’app da palestra gamificata di STZ Labs.',
    },
    challenge: {
        kicker: 'Sfida',
        title: 'Sei stato invitato a una sfida su STZ Gym',
        text: 'Le sfide riuniscono fino a 50 persone per qualche giorno: gareggiate in classifica o sommate in gruppo verso un obiettivo di allenamenti o km.',
        step: 'Torna qui e tocca di nuovo il link per entrare nella sfida dall’app.',
        metaTitle: 'Entra nella sfida — STZ Gym',
        metaDescription: 'Sei stato invitato a una sfida su STZ Gym. Entra dall’app e allenati con il gruppo.',
    },
    plan: {
        kicker: 'Scheda di allenamento',
        title: 'Qualcuno ha condiviso una scheda di allenamento con te',
        text: 'Aprila in STZ Gym per vedere i giorni e gli esercizi e importare la scheda nel tuo allenamento.',
        step: 'Torna qui e tocca di nuovo il link: l’app apre la scheda da importare.',
        metaTitle: 'Scheda condivisa — STZ Gym',
        metaDescription: 'Una scheda di allenamento è stata condivisa con te. Aprila in STZ Gym per vederla e importarla.',
    },
    coach: {
        kicker: 'Invito del personal trainer',
        title: 'Il tuo personal trainer ti ha invitato su STZ Gym',
        text: 'Con l’app ricevi le schede del tuo personal trainer, ti alleni con tutta la gamification e il personal trainer segue i tuoi progressi.',
        step: 'Torna qui e tocca di nuovo il link per accettare l’invito dall’app.',
        metaTitle: 'Invito del tuo personal trainer — STZ Gym',
        metaDescription: 'Il tuo personal trainer ti ha invitato ad allenarvi insieme su STZ Gym.',
    },
    coachProfile: {
        kicker: 'Personal trainer',
        title: 'Scopri il personal trainer {id} su STZ Gym',
        text: 'Nell’app vedi il profilo e le schede pubblicate, e puoi chiedere di allenarti con questo personal trainer.',
        step: 'Torna qui e tocca di nuovo il link per vedere il profilo di {id} nell’app.',
        metaTitle: 'Personal trainer {id} — STZ Gym',
        metaDescription: 'Guarda il profilo del personal trainer {id} su STZ Gym, l’app da palestra di STZ Labs.',
    },
};

const COPY = { pt, en, es, fr, de, it };

export const getGymLinkCopy = (locale) => COPY[locale] || COPY[DEFAULT_LOCALE];

/** Troca {id} pelo @ ou código mostrado. */
export const fillGymLinkText = (text, shownId) => text.replaceAll('{id}', shownId);
