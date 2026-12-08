/**
 * STZ Gym — política de privacidade e exclusão de conta.
 * O app existe em PT e EN; os demais idiomas do site mostram a versão em inglês.
 * Ao mudar o que o app coleta ou apaga, atualize aqui e em `updated`.
 */

import { GYM_SLUG } from './stzGym';

export const GYM_CONTACT_EMAIL = 'contato@stzlabs.com';

const LEGAL_PATHS = { privacy: 'privacy', deleteAccount: 'delete-account' };

export const gymLegalPath = (locale, page) => `/${locale}/projects/${GYM_SLUG}/${LEGAL_PATHS[page]}`;

const pt = {
    nav: { privacy: 'Política de privacidade', deleteAccount: 'Excluir conta' },
    updatedLabel: 'Atualizado em',
    updated: '8 de dezembro de 2026',
    privacy: {
        title: 'STZ Gym — Política de Privacidade',
        description: 'Quais dados o STZ Gym usa, onde ficam e como apagá-los.',
        intro: 'O STZ Gym é um app de treino, nutrição e progressão gamificada desenvolvido pela STZ LABS. Esta página explica quais dados o app usa, para quê, onde eles ficam e como você pode apagá-los.',
        sections: [
            {
                title: 'Sem conta (convidado)',
                paragraphs: ['Você pode usar o app sem entrar com o Google. Nesse modo os seus dados ficam só no aparelho, o app cria um identificador anônimo e os recursos online (liga, amigos, guilda, compras) pedem para conectar uma conta.'],
            },
            {
                title: 'Dados que você registra no app',
                paragraphs: ['Ficam no banco de dados do aparelho e, se você entrar com o Google, também numa cópia sincronizada no nosso servidor (Supabase), para você recuperar tudo ao trocar de celular:'],
                items: [
                    'Perfil físico: data de nascimento, altura, peso e histórico de peso, sexo (opcional) e objetivo.',
                    'Treinos: fichas, treinos feitos, séries, cargas, repetições, recordes, conquistas e metas.',
                    'Corridas: data, duração, distância, ritmo, calorias e elevação. O trajeto e os locais que você marca como sensíveis (como casa e trabalho) ficam só no aparelho e nunca são enviados.',
                    'Nutrição: perfil, rotina de refeições, refeições marcadas, água e preferências alimentares.',
                    'Preferências do app: tema, idioma, lembretes e configurações.',
                ],
            },
            {
                title: 'Dados usados pelos recursos online',
                paragraphs: ['Com uma conta Google conectada:'],
                items: [
                    'Conta: o Firebase Authentication nos passa um identificador da conta, seu e-mail e seu nome.',
                    'Progressão competitiva: os treinos e corridas concluídos (exercícios, séries, horários, duração e distância) são enviados para o servidor calcular e validar poder, rank, liga, nível, sequência, missões, moedas e gemas. Guardamos também o fuso horário do aparelho para fechar os dias na hora certa.',
                    'Perfil público: nome de exibição, @usuário, nível, título, rank, liga, guilda, borda, capa e destaques da carta ficam visíveis para outros usuários. Em Privacidade você escolhe quem vê os detalhes.',
                    'Social: pedidos de amizade, amizades e bloqueios; guildas, pactos, desafios privados, grupos do boss e raids de que você participa; o feed de atividades com amigos.',
                    'Comunidade: sugestões, relatos de bug e apoios que você envia, e denúncias de nomes ou guildas (junto com uma cópia do conteúdo denunciado, para análise).',
                    'Notificações push: o token do aparelho no Firebase Cloud Messaging, para avisos sociais e de presentes. Você pode desligar em Configurações.',
                ],
            },
            {
                title: 'Health Connect',
                paragraphs: [
                    'Se você permitir, o app lê do Health Connect, no Android, suas sessões de exercício e os dados delas: distância, passos, velocidade, calorias, ganho de elevação, trajeto e frequência cardíaca.',
                    'Corridas importadas entram no histórico do app e no card de compartilhamento. Da frequência cardíaca, só um resumo da sessão (número de leituras, média, máxima, cobertura e o app de origem) é enviado ao servidor para conceder o selo Verificado; as leituras em si não saem do aparelho.',
                    'Se você ativar a opção, o app grava no Health Connect os treinos feitos no STZ Gym (tipo, início e fim). Nada vindo do Health Connect é usado para publicidade ou vendido. Você pode revogar o acesso a qualquer momento nas configurações do Health Connect.',
                ],
            },
            {
                title: 'Compras',
                paragraphs: ['Assinatura STZ Pro e pacotes de gemas são vendidos pela Google Play. O pagamento é feito pelo Google; nós não recebemos dados de cartão. O RevenueCat recebe o recibo da compra ligado ao identificador da sua conta e nos avisa para liberar o Pro ou creditar as gemas.'],
            },
            {
                title: 'Diagnóstico e estatísticas de uso',
                paragraphs: ['Usamos o Firebase Crashlytics para receber relatórios de falhas (dados técnicos do aparelho e do erro) e o Google Analytics for Firebase para estatísticas de uso (eventos como treino concluído, com um identificador da instalação). O app não usa o identificador de publicidade.'],
            },
            {
                title: 'Permissões do aparelho',
                items: [
                    'Câmera: só para ler QR codes de amigos e de treinos compartilhados. As imagens não são salvas nem enviadas.',
                    'Fotos: só quando você escolhe uma imagem para o card de compartilhamento de corrida. A imagem não é enviada aos nossos servidores.',
                    'Notificações: lembretes de treino, água e refeições agendados no aparelho, e avisos push.',
                    'Health Connect: como descrito acima, só com a sua permissão.',
                ],
            },
            {
                title: 'O que não fazemos',
                items: [
                    'Não vendemos seus dados.',
                    'Não exibimos anúncios.',
                    'Não usamos seus dados de treino ou saúde para publicidade.',
                ],
            },
            {
                title: 'Com quem os dados são processados',
                paragraphs: ['Os dados online são processados pelo Google (Firebase Authentication, Cloud Messaging, Crashlytics, Analytics e Google Play), pelo Supabase (banco de dados e servidor do app) e pelo RevenueCat (compras). Eles só tratam os dados para operar esses serviços.'],
            },
            {
                title: 'Retenção e exclusão',
                paragraphs: [
                    'Os dados do servidor ficam guardados enquanto sua conta existir. Ao excluir a conta, apagamos a conta de login, a cópia sincronizada, toda a progressão, liga, amigos, guilda, compras e o cliente no RevenueCat. Os dados locais são apagados do aparelho.',
                    'Registros de compra que a lei obriga a guardar ficam com o Google Play. Relatórios de falha e estatísticas de uso não ficam ligados ao seu e-mail e são mantidos pelo Google conforme a retenção do Firebase.',
                ],
                link: 'deleteAccount',
            },
            {
                title: 'Contato',
                paragraphs: ['Dúvidas ou pedidos sobre seus dados: {email}.'],
            },
        ],
    },
    deleteAccount: {
        title: 'STZ Gym — Excluir sua conta',
        description: 'Como excluir sua conta do STZ Gym e todos os dados ligados a ela.',
        intro: 'Você pode excluir sua conta do STZ Gym a qualquer momento. A exclusão é permanente e não pode ser desfeita.',
        sections: [
            {
                title: 'Pelo app',
                ordered: true,
                items: [
                    'Abra o STZ Gym e entre na aba Perfil.',
                    'Toque no ícone de engrenagem (Configurações).',
                    'No fim da tela, toque em Excluir conta.',
                    'Digite EXCLUIR para confirmar. Se for pedido, entre de novo com o Google.',
                ],
            },
            {
                title: 'Sem o app',
                paragraphs: ['Se você não tem mais o app instalado, envie um e-mail para {email} a partir do endereço da sua conta Google, com o assunto "Excluir conta STZ Gym". Se não tiver acesso a esse e-mail, informe o @usuário. Confirmamos a exclusão em até 30 dias.'],
            },
            {
                title: 'O que é apagado',
                items: [
                    'Sua conta de login (Firebase Authentication).',
                    'A cópia sincronizada dos seus dados (treinos, corridas, nutrição, peso, metas e preferências).',
                    'Treinos e corridas enviados, poder, rank, atributos, liga e histórico de temporadas, moedas, gemas, compras, passe, missões, presentes, @usuário, perfil público, amigos, bloqueios, guilda, pactos, desafios, sugestões e tokens de notificação (Supabase).',
                    'Seu cliente no RevenueCat.',
                    'Os dados locais do app no aparelho em que você fez a exclusão.',
                ],
            },
            {
                title: 'O que pode ser mantido',
                paragraphs: ['Registros de compra que a lei obriga a guardar ficam com o Google Play. Relatórios de falha e estatísticas de uso não ficam ligados ao seu e-mail e são mantidos pelo Google conforme a retenção do Firebase. Os dados locais de outros aparelhos em que você usou o app só somem ao desinstalar o app neles. Fora isso, nada ligado à sua conta fica guardado.'],
            },
        ],
    },
};

const en = {
    nav: { privacy: 'Privacy policy', deleteAccount: 'Delete account' },
    updatedLabel: 'Last updated',
    updated: 'December 8, 2026',
    privacy: {
        title: 'STZ Gym — Privacy Policy',
        description: 'What data STZ Gym uses, where it is kept and how to delete it.',
        intro: 'STZ Gym is a workout, nutrition and gamified progression app made by STZ LABS. This page explains what data the app uses, why, where it is kept and how you can delete it.',
        sections: [
            {
                title: 'Without an account (guest)',
                paragraphs: ['You can use the app without signing in with Google. In this mode your data stays on the device, the app creates an anonymous identifier and online features (league, friends, guild, purchases) ask you to connect an account.'],
            },
            {
                title: 'Data you log in the app',
                paragraphs: ['Kept in the database on your device and, if you sign in with Google, also in a synced copy on our server (Supabase), so you get everything back when you change phones:'],
                items: [
                    'Body profile: birth date, height, weight and weight history, sex (optional) and goal.',
                    'Workouts: plans, completed workouts, sets, loads, reps, records, achievements and goals.',
                    'Runs: date, duration, distance, pace, calories and elevation. The route and the places you mark as sensitive (such as home and work) stay on the device and are never sent.',
                    'Nutrition: profile, meal routine, checked meals, water and food preferences.',
                    'App preferences: theme, language, reminders and settings.',
                ],
            },
            {
                title: 'Data used by online features',
                paragraphs: ['With a Google account connected:'],
                items: [
                    'Account: Firebase Authentication gives us an account identifier, your email and your name.',
                    'Competitive progression: completed workouts and runs (exercises, sets, times, duration and distance) are sent so the server can compute and validate power, rank, league, level, streak, missions, coins and gems. We also keep the device time zone to close days at the right time.',
                    'Public profile: display name, @username, level, title, rank, league, guild, border, cover and card highlights are visible to other users. In Privacy you choose who sees the details.',
                    'Social: friend requests, friendships and blocks; the guilds, pacts, private challenges, boss parties and raids you join; the activity feed with friends.',
                    'Community: suggestions, bug reports and votes you send, and reports of names or guilds (with a copy of the reported content, for review).',
                    'Push notifications: the device token in Firebase Cloud Messaging, for social and gift alerts. You can turn them off in Settings.',
                ],
            },
            {
                title: 'Health Connect',
                paragraphs: [
                    'If you allow it, the app reads from Health Connect on Android your exercise sessions and their data: distance, steps, speed, calories, elevation gained, route and heart rate.',
                    'Imported runs go to the app history and the share card. From heart rate, only a session summary (number of readings, average, maximum, coverage and the source app) is sent to the server to grant the Verified seal; the readings themselves never leave the device.',
                    'If you turn the option on, the app writes the workouts done in STZ Gym (type, start and end) to Health Connect. Nothing from Health Connect is used for advertising or sold. You can revoke access at any time in the Health Connect settings.',
                ],
            },
            {
                title: 'Purchases',
                paragraphs: ['The STZ Pro subscription and gem packs are sold through Google Play. Payment is handled by Google; we never receive card data. RevenueCat receives the purchase receipt linked to your account identifier and tells us to unlock Pro or credit the gems.'],
            },
            {
                title: 'Diagnostics and usage statistics',
                paragraphs: ['We use Firebase Crashlytics to receive crash reports (technical device and error data) and Google Analytics for Firebase for usage statistics (events such as a completed workout, with an installation identifier). The app does not use the advertising ID.'],
            },
            {
                title: 'Device permissions',
                items: [
                    'Camera: only to read QR codes from friends and shared workouts. Images are not saved or sent.',
                    'Photos: only when you pick an image for the run share card. The image is not sent to our servers.',
                    'Notifications: workout, water and meal reminders scheduled on the device, and push alerts.',
                    'Health Connect: as described above, only with your permission.',
                ],
            },
            {
                title: 'What we do not do',
                items: [
                    'We do not sell your data.',
                    'We do not show ads.',
                    'We do not use your workout or health data for advertising.',
                ],
            },
            {
                title: 'Who processes the data',
                paragraphs: ['Online data is processed by Google (Firebase Authentication, Cloud Messaging, Crashlytics, Analytics and Google Play), by Supabase (the app database and server) and by RevenueCat (purchases). They only handle the data to run these services.'],
            },
            {
                title: 'Retention and deletion',
                paragraphs: [
                    'Server data is kept while your account exists. When you delete your account, we delete the sign-in account, the synced copy, all progression, league, friends, guild and purchase data, and the RevenueCat customer. Local data is erased from the device.',
                    'Purchase records that the law requires to keep stay with Google Play. Crash reports and usage statistics are not linked to your email and are kept by Google according to Firebase retention.',
                ],
                link: 'deleteAccount',
            },
            {
                title: 'Contact',
                paragraphs: ['Questions or requests about your data: {email}.'],
            },
        ],
    },
    deleteAccount: {
        title: 'STZ Gym — Delete your account',
        description: 'How to delete your STZ Gym account and all data linked to it.',
        intro: 'You can delete your STZ Gym account at any time. Deletion is permanent and cannot be undone.',
        sections: [
            {
                title: 'In the app',
                ordered: true,
                items: [
                    'Open STZ Gym and go to the Profile tab.',
                    'Tap the gear icon (Settings).',
                    'At the bottom of the screen, tap Delete account.',
                    'Type DELETE to confirm. If asked, sign in with Google again.',
                ],
            },
            {
                title: 'Without the app',
                paragraphs: ['If you no longer have the app installed, email {email} from your Google account address with the subject "Delete STZ Gym account". If you no longer have access to that email, include your @username. We confirm the deletion within 30 days.'],
            },
            {
                title: 'What is deleted',
                items: [
                    'Your sign-in account (Firebase Authentication).',
                    'The synced copy of your data (workouts, runs, nutrition, weight, goals and preferences).',
                    'Sent workouts and runs, power, rank, attributes, league and season history, coins, gems, purchases, pass, missions, gifts, @username, public profile, friends, blocks, guild, pacts, challenges, suggestions and notification tokens (Supabase).',
                    'Your RevenueCat customer.',
                    'The app data on the device where you deleted the account.',
                ],
            },
            {
                title: 'What may be kept',
                paragraphs: ['Purchase records that the law requires to keep stay with Google Play. Crash reports and usage statistics are not linked to your email and are kept by Google according to Firebase retention. Local data on other devices where you used the app is only removed when you uninstall the app there. Nothing else linked to your account is kept.'],
            },
        ],
    },
};

export const getGymLegal = (locale) => (locale === 'pt' ? pt : en);
