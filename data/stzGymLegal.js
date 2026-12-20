/**
 * STZ Gym — política de privacidade, termos de uso e exclusão de conta.
 * Idiomas: pt, en, es, de, fr; os demais idiomas do site mostram a versão em inglês.
 * Ao mudar o que o app coleta ou apaga, atualize aqui e em `updated`.
 */

import { GYM_SLUG } from './stzGym';
import es from './stzGymLegal.es';
import de from './stzGymLegal.de';
import fr from './stzGymLegal.fr';

export const GYM_CONTACT_EMAIL = 'contato@stzlabs.com';

const LEGAL_PATHS = { privacy: 'privacy', terms: 'terms', deleteAccount: 'delete-account' };

/** Order of the legal links shown on the project page and at the bottom of each legal page. */
export const GYM_LEGAL_PAGES = ['privacy', 'terms', 'deleteAccount'];

export const gymLegalPath = (locale, page) => `/${locale}/projects/${GYM_SLUG}/${LEGAL_PATHS[page]}`;

const pt = {
    nav: { privacy: 'Política de privacidade', terms: 'Termos de uso', deleteAccount: 'Excluir conta' },
    updatedLabel: 'Atualizado em',
    updated: '20 de dezembro de 2026',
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
                    'Conta: o Firebase Authentication nos passa um identificador da conta, seu e-mail e seu nome. No cadastro, o app sugere o seu primeiro nome como nome de exibição e @usuário; você pode trocar antes de confirmar.',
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
                title: 'Bases legais (LGPD e GDPR)',
                items: [
                    'Execução do contrato: conta, sincronização, progressão competitiva, recursos sociais e compras, que são o próprio serviço que você usa.',
                    'Consentimento: Health Connect e notificações, pedidos no aparelho e revogáveis a qualquer momento.',
                    'Legítimo interesse: relatórios de falha, estatísticas de uso e prevenção de fraude e trapaça no ranking.',
                    'Obrigação legal: registros de compra exigidos por lei.',
                    'Dados de saúde: treinos, peso corporal e resumos de frequência cardíaca podem ser dados de saúde. Só os tratamos com o seu consentimento explícito (LGPD art. 11; GDPR art. 9(2)(a)), dado quando você escolhe registrá-los ou conectar o Health Connect. Você pode revogá-lo a qualquer momento apagando os dados ou a conta.',
                ],
            },
            {
                title: 'Transferência internacional',
                paragraphs: [
                    'Google, Supabase e RevenueCat podem armazenar e processar os dados em servidores fora do Brasil, como nos Estados Unidos. Essas empresas adotam cláusulas contratuais e medidas de segurança próprias para proteger os dados, e a transferência acontece só para operar os serviços descritos acima.',
                    'Para quem está no Espaço Econômico Europeu, no Reino Unido ou na Suíça, essas transferências se apoiam em decisões de adequação (como o EU–US Data Privacy Framework) ou nas Cláusulas Contratuais Padrão da Comissão Europeia usadas por esses fornecedores.',
                ],
            },
            {
                title: 'Seus direitos',
                paragraphs: ['Pela LGPD (art. 18), pela GDPR europeia e britânica (arts. 15–22) e por leis parecidas onde você mora, você pode pedir, a qualquer momento:'],
                items: [
                    'Confirmação de que tratamos seus dados e acesso a eles.',
                    'Correção de dados incompletos, inexatos ou desatualizados.',
                    'Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei.',
                    'Portabilidade dos dados a outro fornecedor.',
                    'Eliminação dos dados e informação sobre com quem eles são compartilhados.',
                    'Revogação do consentimento e informação sobre as consequências de não consentir.',
                    'Limitação do tratamento e oposição ao tratamento baseado em legítimo interesse.',
                    'Não ficar sujeito a decisões tomadas só por tratamento automatizado com efeitos jurídicos ou igualmente relevantes (o app não toma nenhuma).',
                ],
                paragraphsAfter: ['Envie o pedido para {email}. Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD) ou à autoridade de proteção de dados do país onde você mora.'],
            },
            {
                title: 'Crianças',
                paragraphs: ['O STZ Gym não é destinado a menores de 13 anos e não coletamos dados deles de propósito. Se você souber de uma conta de criança, escreva para {email} e nós a excluímos.'],
            },
            {
                title: 'Contato',
                paragraphs: ['Dúvidas ou pedidos sobre seus dados: {email}. O controlador dos dados é a STZ LABS, operada por StarzynhoBR (pessoa física, Brasil).'],
            },
        ],
    },
    terms: {
        title: 'STZ Gym — Termos de Uso',
        description: 'Regras de uso do STZ Gym: conta, conduta, itens virtuais, assinatura e responsabilidades.',
        intro: 'Estes termos valem para quem usa o STZ Gym, app da STZ LABS. Ao usar o app você concorda com eles e com a Política de privacidade.',
        sections: [
            {
                title: 'Quem pode usar',
                paragraphs: ['Você precisa ter pelo menos 13 anos. Menores de 18 anos devem usar o app com a autorização de um responsável, inclusive para fazer compras.'],
            },
            {
                title: 'Saúde e treino',
                paragraphs: ['O STZ Gym organiza treinos, nutrição e progresso, mas não é aconselhamento médico, nutricional ou de educação física. Consulte um profissional antes de começar ou mudar um treino ou dieta, respeite seus limites e pare se sentir dor ou mal-estar. Cálculos como calorias, cargas sugeridas e metas são estimativas.'],
            },
            {
                title: 'Sua conta',
                items: [
                    'Você é responsável pela sua conta Google e pelo que é feito nela.',
                    'O @usuário, o nome de exibição e o nome de guilda não podem ser ofensivos, se passar por outra pessoa ou usar nomes reservados. Podemos recusar, trocar ou remover nomes que quebrem essa regra. Você pode alterar o @usuário uma única vez; depois disso, só por pedido ao suporte, sujeito a análise.',
                    'Uma pessoa, uma conta: contas extras para ganhar recompensas, presentes ou vantagem no ranking não são permitidas.',
                ],
            },
            {
                title: 'Conduta',
                paragraphs: ['Rank, liga, guildas e eventos dependem de treinos reais. Não é permitido:'],
                items: [
                    'Registrar treinos ou corridas que não aconteceram ou inflar séries, cargas e distâncias.',
                    'Usar bots, scripts, apps modificados ou falhas do sistema para ganhar moedas, gemas, XP ou posição.',
                    'Assediar, ameaçar ou ofender outros usuários, ou enviar conteúdo ilegal ou impróprio na Comunidade.',
                ],
                paragraphsAfter: ['Você pode denunciar nomes e guildas pelo app. Analisamos as denúncias e podemos corrigir resultados, retirar recompensas, suspender ou encerrar contas que quebrem estas regras.'],
            },
            {
                title: 'Moedas, gemas e itens virtuais',
                items: [
                    'Moedas, gemas, temas, bordas, títulos e outros itens são uma licença de uso dentro do app. Não têm valor em dinheiro, não podem ser trocados por dinheiro e não podem ser transferidos para outra conta.',
                    'Gemas compradas são processadas pela Google Play. Se uma compra for reembolsada ou estornada, as gemas correspondentes são removidas.',
                    'Saldos ou itens recebidos por erro, falha ou trapaça podem ser corrigidos.',
                    'Preços, recompensas e o equilíbrio do jogo podem mudar para manter a competição justa.',
                ],
            },
            {
                title: 'Assinatura STZ Pro',
                paragraphs: ['O STZ Pro é uma assinatura vendida pela Google Play, com renovação automática no fim de cada período até você cancelar. Preço e período aparecem na loja antes da compra. Você cancela em Google Play > Pagamentos e assinaturas, e o Pro continua até o fim do período já pago. Reembolsos seguem as regras da Google Play e o Código de Defesa do Consumidor.'],
            },
            {
                title: 'Conteúdo e propriedade',
                paragraphs: ['O app, suas artes, nomes e marcas pertencem à STZ LABS. Os dados de treino que você registra continuam seus. Sugestões que você envia na Comunidade podem ser usadas para melhorar o app, sem obrigação de pagamento.'],
            },
            {
                title: 'Disponibilidade',
                paragraphs: ['Fazemos o possível para o app funcionar bem, mas ele pode ter falhas, pausas para manutenção ou recursos que mudam ou deixam de existir. Os dados do modo convidado ficam só no aparelho; conecte uma conta para tê-los sincronizados.'],
            },
            {
                title: 'Responsabilidade',
                paragraphs: ['Na medida permitida pela lei, a STZ LABS não responde por lesões decorrentes de treinos, por perda de dados guardados só no aparelho ou por danos indiretos do uso do app. Nada nestes termos limita os direitos que o Código de Defesa do Consumidor garante a você.'],
            },
            {
                title: 'Encerramento',
                paragraphs: ['Você pode parar de usar o app e excluir sua conta quando quiser. Podemos suspender ou encerrar contas que violem estes termos; em casos graves, sem aviso prévio.'],
                link: 'deleteAccount',
            },
            {
                title: 'Mudanças e lei aplicável',
                paragraphs: [
                    'Podemos atualizar estes termos. Mudanças importantes são avisadas no app ou nesta página, com a nova data acima. Continuar usando o app depois disso significa aceitar a nova versão.',
                    'Estes termos seguem a lei brasileira. Fica eleito o foro do seu domicílio.',
                ],
            },
            {
                title: 'Contato',
                paragraphs: ['Dúvidas sobre estes termos: {email}.'],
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
    nav: { privacy: 'Privacy policy', terms: 'Terms of use', deleteAccount: 'Delete account' },
    updatedLabel: 'Last updated',
    updated: 'December 20, 2026',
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
                    'Account: Firebase Authentication gives us an account identifier, your email and your name. At sign-up, the app suggests your first name as display name and @username; you can change them before confirming.',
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
                title: 'Legal bases (LGPD and GDPR)',
                items: [
                    'Performance of contract: account, sync, competitive progression, social features and purchases, which are the service you use.',
                    'Consent: Health Connect and notifications, requested on the device and revocable at any time.',
                    'Legitimate interest: crash reports, usage statistics and preventing fraud and ranking cheats.',
                    'Legal obligation: purchase records required by law.',
                    'Health data: workouts, body weight and heart-rate summaries may count as health data. We process them only with your explicit consent (GDPR art. 9(2)(a); LGPD art. 11), which you give when you choose to log them or connect Health Connect. You can withdraw it at any time by deleting the data or your account.',
                ],
            },
            {
                title: 'International transfer',
                paragraphs: [
                    'Google, Supabase and RevenueCat may store and process data on servers outside Brazil, such as in the United States. These companies use contractual clauses and their own security measures to protect the data, and the transfer only happens to run the services described above.',
                    'If you are in the European Economic Area, the UK or Switzerland, these transfers rely on adequacy decisions (such as the EU–US Data Privacy Framework) or the European Commission\'s Standard Contractual Clauses used by these providers.',
                ],
            },
            {
                title: 'Your rights',
                paragraphs: ['Under Brazil\'s LGPD (art. 18), the EU and UK GDPR (arts. 15–22) and similar laws where you live, you can ask at any time for:'],
                items: [
                    'Confirmation that we process your data, and access to it.',
                    'Correction of incomplete, inaccurate or outdated data.',
                    'Anonymization, blocking or deletion of unnecessary data or data processed unlawfully.',
                    'Portability of the data to another provider.',
                    'Deletion of the data and information on who it is shared with.',
                    'Withdrawal of consent and information on the consequences of not consenting.',
                    'Restriction of processing, and objection to processing based on legitimate interest.',
                    'Not to be subject to decisions based solely on automated processing with legal or similarly significant effects (the app makes none).',
                ],
                paragraphsAfter: ['Send your request to {email}. We reply within 15 days. You can also complain to Brazil\'s data protection authority (ANPD) or the authority where you live (in the EU, your national data protection authority).'],
            },
            {
                title: 'Children',
                paragraphs: ['STZ Gym is not meant for children under 13 and we do not knowingly collect their data. If you know of a child\'s account, write to {email} and we will delete it.'],
            },
            {
                title: 'Contact',
                paragraphs: ['Questions or requests about your data: {email}. The data controller is STZ LABS, operated by StarzynhoBR (individual, Brazil).'],
            },
        ],
    },
    terms: {
        title: 'STZ Gym — Terms of Use',
        description: 'Rules for using STZ Gym: account, conduct, virtual items, subscription and responsibilities.',
        intro: 'These terms apply to everyone who uses STZ Gym, an app by STZ LABS. By using the app you agree to them and to the Privacy policy.',
        sections: [
            {
                title: 'Who can use it',
                paragraphs: ['You must be at least 13 years old. If you are under 18, use the app with a parent or guardian\'s permission, including for purchases.'],
            },
            {
                title: 'Health and training',
                paragraphs: ['STZ Gym organizes workouts, nutrition and progress, but it is not medical, nutritional or fitness advice. Talk to a professional before starting or changing a workout or diet, respect your limits and stop if you feel pain or unwell. Figures such as calories, suggested loads and goals are estimates.'],
            },
            {
                title: 'Your account',
                items: [
                    'You are responsible for your Google account and for what is done with it.',
                    'Your @username, display name and guild name cannot be offensive, impersonate someone else or use reserved names. We may refuse, change or remove names that break this rule. You can change your @username only once; after that, only by asking support, subject to review.',
                    'One person, one account: extra accounts to earn rewards, gifts or a ranking edge are not allowed.',
                ],
            },
            {
                title: 'Conduct',
                paragraphs: ['Rank, league, guilds and events depend on real workouts. You may not:'],
                items: [
                    'Log workouts or runs that did not happen, or inflate sets, loads and distances.',
                    'Use bots, scripts, modified apps or system bugs to earn coins, gems, XP or position.',
                    'Harass, threaten or insult other users, or post illegal or inappropriate content in the Community.',
                ],
                paragraphsAfter: ['You can report names and guilds in the app. We review reports and may correct results, take back rewards, or suspend or close accounts that break these rules.'],
            },
            {
                title: 'Coins, gems and virtual items',
                items: [
                    'Coins, gems, themes, borders, titles and other items are a license to use inside the app. They have no cash value, cannot be exchanged for money and cannot be moved to another account.',
                    'Purchased gems are processed by Google Play. If a purchase is refunded or charged back, the matching gems are removed.',
                    'Balances or items received through errors, bugs or cheating may be corrected.',
                    'Prices, rewards and game balance may change to keep the competition fair.',
                ],
            },
            {
                title: 'STZ Pro subscription',
                paragraphs: ['STZ Pro is a subscription sold through Google Play that renews automatically at the end of each period until you cancel. The price and period are shown in the store before you buy. Cancel in Google Play > Payments & subscriptions; Pro stays active until the end of the period already paid. Refunds follow Google Play rules and the consumer law that applies to you.'],
            },
            {
                title: 'Content and ownership',
                paragraphs: ['The app, its art, names and brands belong to STZ LABS. The workout data you log remains yours. Suggestions you send in the Community may be used to improve the app, with no obligation to pay.'],
            },
            {
                title: 'Availability',
                paragraphs: ['We do our best to keep the app working well, but it may have bugs, maintenance pauses, or features that change or are removed. Guest mode data stays only on the device; connect an account to keep it synced.'],
            },
            {
                title: 'Liability',
                paragraphs: ['To the extent permitted by law, STZ LABS is not liable for injuries from workouts, for loss of data kept only on the device, or for indirect damages from using the app. Nothing in these terms limits the rights consumer law gives you.'],
            },
            {
                title: 'Termination',
                paragraphs: ['You can stop using the app and delete your account whenever you want. We may suspend or close accounts that violate these terms; in serious cases, without prior notice.'],
                link: 'deleteAccount',
            },
            {
                title: 'Changes and governing law',
                paragraphs: [
                    'We may update these terms. Important changes are announced in the app or on this page, with the new date above. Continuing to use the app after that means you accept the new version.',
                    'These terms are governed by Brazilian law, without prejudice to the mandatory consumer protections of the country where you live.',
                ],
            },
            {
                title: 'Contact',
                paragraphs: ['Questions about these terms: {email}.'],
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

const byLocale = { pt, es, de, fr };

export const getGymLegal = (locale) => byLocale[locale] || en;
