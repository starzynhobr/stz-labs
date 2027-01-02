/** Textos da página. Só entra aqui o que já está na build distribuída. Os outros idiomas têm as mesmas chaves. */
const copy = {
    metaTitle: 'RPG de ação em Alpha fechada',
    description: 'RPG de ação em 3D, visto de cima: seis heróis, masmorras cheias de problemas e uma vila que espera você voltar. Alpha fechada para Windows.',
    genre: 'RPG de ação',
    tagline: 'Junte a tropa. Desça às ruínas. Volte antes do fogo apagar.',
    platform: 'Windows 10 e 11, 64 bits',
    channelName: 'Alpha fechada',
    intro: {
        title: 'Lá embaixo, problema. Aqui em cima, casa.',
        text: [
            'As ruínas estão cheias de esqueletos que não aceitaram a aposentadoria. Alguém precisa descer, e a tropa é você.',
            'Cada fase é uma descida curta: abra caminho, leia o golpe antes dele sair, junte o que cair e volte ao Refúgio para gastar tudo na forja.',
        ],
    },
    heroes: {
        warrior: { role: 'Guerreiro', line: 'Escudo à frente.', text: 'Espada e escudo. Segura a linha e apara o que der.' },
        samurai: { role: 'Samurai', line: 'Um corte, uma decisão.', text: 'Katana. Cortes rápidos, com direção e hora certa.' },
        ember: { role: 'Berserker', line: 'Na linha de frente.', text: 'Martelo e machado. Golpe pesado, que abre caminho.' },
        fern: { role: 'Arqueiro', line: 'Sempre um passo à frente.', text: 'Arco para longe, lâmina para os encontros próximos.' },
        mist: { role: 'Mago', line: 'Um pouco de magia resolve.', text: 'Cajado. Projéteis arcanos, e mana para administrar.' },
        cleric: { role: 'Clériga', line: 'Ninguém fica para trás.', text: 'Cetro e livro. Cura a tropa enquanto pune à distância.' },
    },
    combat: {
        title: 'Todo golpe avisa antes de sair',
        text: 'O inimigo marca, você decide: esquivar, aparar ou interromper. Acertar na hora quebra a postura, e postura quebrada é convite.',
        points: [
            { title: 'Campanha', text: '50 fases em cinco capítulos, cada um com clima e inimigos próprios.' },
            { title: 'Torre', text: 'Andares cada vez mais difíceis, com chefe a cada cinco. Abre no nível 40.' },
            { title: 'Masmorras elementais', text: 'Fogo, trevas e os materiais que só existem lá. Abrem no nível 100.' },
            { title: 'Forja', text: 'Evolua, encaixe joias e recicle. Do comum ao mítico.' },
        ],
        images: [
            'A tropa cerca um inimigo de postura quebrada, com números de dano saltando',
            'Combate em grupo nas ruínas iluminadas por tochas',
            'Golpe giratório atinge vários inimigos numa sala de pedra',
        ],
    },
    village: {
        name: 'Vila do Refúgio',
        title: 'O Refúgio não para quando você sai',
        text: 'Amanhece, chove, os lampiões acendem. Tem coelho no gramado, gato na varanda e pato no lago. É aqui que o ouro vira arma e a descida vira história.',
        moments: { aurora: 'Aurora', dia: 'Dia', dourada: 'Fim de tarde', noite: 'Noite', chuva: 'Chuva' },
        places: [
            { name: 'Castelo', text: 'Heróis, baús e melhorias da conta.' },
            { name: 'Forja', text: 'Onde a arma boa fica melhor.' },
            { name: 'Mercado', text: 'Chaves, itens do dia e companheiros.' },
            { name: 'Torre', text: 'Para quem acha que já está forte.' },
        ],
    },
    pets: {
        title: 'Eles vão junto. E brigam.',
        text: 'Cada companheiro tem passiva e um jeito próprio de ajudar na luta: o Guardião ergue muralha, o Draguinho deixa o chão em brasa.',
        list: {
            brasa_drake: { name: 'Draguinho de Brasa', text: 'Fogo que marca e explode.' },
            moss_turtle: { name: 'Tartaruga de Musgo', text: 'Casco, calma e proteção.' },
            wind_fox: { name: 'Raposa do Vento', text: 'Passos mais leves para a tropa.' },
            stone_guardian: { name: 'Guardião de Pedra', text: 'Provoca, aguenta, levanta muralha.' },
            dusk_raven: { name: 'Corvo do Crepúsculo', text: 'De olho no alvo mais perigoso.' },
        },
        workshop: { badge: 'Prévia da oficina', title: 'Em construção', alt: 'Os 30 companheiros modelados até agora', text: 'Na oficina já há 30 modelados. Os que ainda não estão no jogo aparecem aqui só como prévia.' },
    },
    enemies: {
        title: 'Quem espera lá embaixo',
        list: [
            { name: 'Lanceiro', text: 'Alcance longo, paciência curta.' },
            { name: 'Arqueiro', text: 'Vai mirar em você. Sempre em você.' },
        ],
    },
    gallery: [
        'Vila do Refúgio no fim da tarde',
        'Luta nas ruínas com efeitos de gelo',
        'Vila do Refúgio à noite, com lampiões acesos',
        'Inimigo com a postura aberta cercado pela tropa',
        'Chuva na Vila do Refúgio',
        'Sala em chamas no terceiro capítulo',
    ],
    alpha: {
        title: 'Alpha fechada: o que esperar',
        points: [
            'Para criar a conta é preciso um convite individual. Baixar não gasta o convite.',
            'O jogo é online. O servidor é pequeno e às vezes fica desligado; o estado dele aparece no topo desta página.',
            'Seu progresso fica salvo no servidor, mas números e regras ainda vão mudar.',
            'Achou algo estranho? Conte para quem mandou o convite, com um print se der.',
        ],
    },
    install: {
        launcher: [
            'Baixe o launcher e abra o arquivo.',
            'Escolha a pasta, ou deixe a sugerida, e clique em Instalar.',
            'Clique em Jogar e crie a conta com o seu convite.',
        ],
        zip: ['Baixe o .zip e extraia a pasta inteira.', 'Abra TropaRampage.exe.', 'Crie a conta com o seu convite.'],
        warning: 'O Windows pode mostrar "O Windows protegeu o computador", porque o programa ainda não tem certificado de assinatura. Confira que o arquivo veio de stzlabs.com; depois, Mais informações mostra a opção de executar. Não desative o antivírus.',
    },
    faq: [
        { q: 'É de graça?', a: 'Sim. Nesta Alpha não há nada para comprar.' },
        { q: 'Como consigo um convite?', a: 'Por enquanto os convites são individuais, para amigos e família.' },
        { q: 'Roda no meu PC?', a: 'Precisa de Windows 10 ou 11 de 64 bits e uma placa de vídeo com DirectX 12. Ainda não medimos em placas mais fracas; contar como foi no seu ajuda muito.' },
        { q: 'Dá para jogar com amigos?', a: 'Ainda não na mesma partida. Hoje cada pessoa joga a própria campanha, com conta online.' },
        { q: 'Dá para jogar sem internet?', a: 'Não. As lutas são conferidas pelo servidor.' },
        { q: 'Tem para celular ou Mac?', a: 'Não. Só Windows.' },
        { q: 'O servidor está desligado. E agora?', a: 'Dá para baixar e atualizar normalmente. Para jogar, espere ele voltar: o progresso está guardado.' },
    ],
    ui: {
        nav: 'Navegação de {name}', home: 'Página do jogo', journal: 'Diário', patchNotes: 'Notas de atualização', heroSection: 'Apresentação principal',
        status: { loading: 'Consultando servidor', online: 'Servidor ligado', offline: 'Servidor desligado', maintenance: 'Em manutenção' },
        soon: 'Em breve', noVersion: 'Nenhuma versão disponível agora. Tente de novo mais tarde.',
        getLauncher: 'Baixar launcher para Windows', getZip: 'Baixar jogo para Windows (.zip)', orZip: 'Ou baixe o .zip ({size})', version: 'Versão {version}',
        launcherNote: 'O launcher instala o jogo (cerca de {size}) e cuida das atualizações.', inviteNote: 'Para criar a conta é preciso um convite.',
        heroes: 'A tropa', pickHero: 'Selecionar herói', moments: 'Momentos do dia na Vila do Refúgio',
        galleryTitle: 'Da vila ao fundo da masmorra', galleryHint: 'Clique em qualquer cena para ampliar.', enlarge: 'Ampliar imagem: {alt}', viewer: 'Visualizador de imagem da galeria', counter: '{n} de {total}', close: 'Fechar', previous: 'Anterior', next: 'Próxima',
        journalTitle: 'Diário de desenvolvimento', allPosts: 'Ver todas as entradas', noPostsHome: 'Ainda sem entradas publicadas', noPostsHomeText: 'Assim que sair a primeira nota de bastidores, ela aparece por aqui.',
        draft: 'Rascunho', minutes: '{n} min', readingTime: '{n} min de leitura',
        journalLead: 'Bastidores, arte e decisões de {name}.', journalMeta: 'Bastidores do Tropa Rampage: arte, decisões e o que deu errado no caminho.', noPosts: 'Nenhuma entrada publicada ainda', noPostsText: 'O diário está em preparo. Volte mais tarde para acompanhar os bastidores do Refúgio e das ruínas.',
        backToJournal: 'Voltar ao diário', gamePage: 'Página de {name}', otherPosts: 'Outras entradas',
        before: 'Antes', after: 'Depois', beforeAlt: 'Imagem antes da mudança', afterAlt: 'Imagem depois da mudança', compareHint: 'Arraste ou use as setas do teclado para comparar', compareLabel: 'Comparar antes e depois',
        updates: 'Últimas atualizações', fullHistory: 'Histórico completo', current: 'Versão atual', noUpdates: 'Nenhuma versão publicada ainda. Assim que sair uma build, o resumo das mudanças aparece aqui.',
        notesLead: 'O que mudou em cada versão publicada de {name}.', notesMeta: 'O que mudou em cada versão distribuída do Tropa Rampage.', noNotes: 'Ainda não há versões publicadas neste canal. Assim que a primeira build sair, o histórico completo aparece aqui.',
        sections: { novidades: 'Novidades', melhorias: 'Melhorias', balanceamento: 'Balanceamento', correcoes: 'Correções', conhecidos: 'Problemas conhecidos' },
        // As notas vêm do painel, em português; os outros idiomas avisam.
        onlyPortuguese: '',
        download: 'Baixar e instalar', withLauncher: 'Com o launcher', zipPackage: 'Pacote .zip', windowsWarning: 'Aviso do Windows', faq: 'Perguntas frequentes',
    },
};

export default copy;
