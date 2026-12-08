/**
 * STZ Gym — politique de confidentialité, conditions d'utilisation et suppression de compte (français).
 * Même structure que `en` dans stzGymLegal.js. Quand le contenu change, mettre à jour toutes les langues.
 */

const legal = {
    nav: { privacy: 'Politique de confidentialité', terms: 'Conditions d\'utilisation', deleteAccount: 'Supprimer le compte' },
    updatedLabel: 'Dernière mise à jour',
    updated: '8 décembre 2026',
    privacy: {
        title: 'STZ Gym — Politique de confidentialité',
        description: 'Quelles données STZ Gym utilise, où elles sont conservées et comment les supprimer.',
        intro: 'STZ Gym est une application d\'entraînement, de nutrition et de progression gamifiée créée par STZ LABS. Cette page explique quelles données l\'application utilise, pourquoi, où elles sont conservées et comment tu peux les supprimer.',
        sections: [
            {
                title: 'Sans compte (invité)',
                paragraphs: ['Tu peux utiliser l\'application sans te connecter avec Google. Dans ce mode, tes données restent sur l\'appareil, l\'application crée un identifiant anonyme et les fonctions en ligne (ligue, amis, guilde, achats) te demandent de connecter un compte.'],
            },
            {
                title: 'Données que tu enregistres dans l\'application',
                paragraphs: ['Elles sont conservées dans la base de données de ton appareil et, si tu te connectes avec Google, aussi dans une copie synchronisée sur notre serveur (Supabase), pour que tu retrouves tout quand tu changes de téléphone :'],
                items: [
                    'Profil physique : date de naissance, taille, poids et historique du poids, sexe (facultatif) et objectif.',
                    'Entraînements : programmes, séances terminées, séries, charges, répétitions, records, succès et objectifs.',
                    'Courses : date, durée, distance, allure, calories et dénivelé. Le tracé et les lieux que tu marques comme sensibles (comme le domicile et le travail) restent sur l\'appareil et ne sont jamais envoyés.',
                    'Nutrition : profil, routine de repas, repas cochés, eau et préférences alimentaires.',
                    'Préférences de l\'application : thème, langue, rappels et réglages.',
                ],
            },
            {
                title: 'Données utilisées par les fonctions en ligne',
                paragraphs: ['Avec un compte Google connecté :'],
                items: [
                    'Compte : Firebase Authentication nous transmet un identifiant de compte, ton adresse e-mail et ton nom.',
                    'Progression compétitive : les séances et courses terminées (exercices, séries, horaires, durée et distance) sont envoyées pour que le serveur calcule et valide la puissance, le rang, la ligue, le niveau, la série, les missions, les pièces et les gemmes. Nous conservons aussi le fuseau horaire de l\'appareil pour clôturer les jours à la bonne heure.',
                    'Profil public : nom d\'affichage, @nom d\'utilisateur, niveau, titre, rang, ligue, guilde, bordure, couverture et temps forts de la carte sont visibles par les autres utilisateurs. Dans Confidentialité, tu choisis qui voit les détails.',
                    'Social : demandes d\'ami, amitiés et blocages ; les guildes, pactes, défis privés, groupes de boss et raids auxquels tu participes ; le fil d\'activité avec tes amis.',
                    'Communauté : suggestions, signalements de bugs et votes que tu envoies, et signalements de noms ou de guildes (avec une copie du contenu signalé, pour examen).',
                    'Notifications push : le jeton de l\'appareil dans Firebase Cloud Messaging, pour les alertes sociales et de cadeaux. Tu peux les désactiver dans les Réglages.',
                ],
            },
            {
                title: 'Health Connect',
                paragraphs: [
                    'Si tu l\'autorises, l\'application lit dans Health Connect, sur Android, tes séances d\'exercice et leurs données : distance, pas, vitesse, calories, dénivelé positif, tracé et fréquence cardiaque.',
                    'Les courses importées vont dans l\'historique de l\'application et sur la carte de partage. De la fréquence cardiaque, seul un résumé de la séance (nombre de mesures, moyenne, maximum, couverture et application source) est envoyé au serveur pour accorder le sceau Vérifié ; les mesures elles-mêmes ne quittent jamais l\'appareil.',
                    'Si tu actives l\'option, l\'application écrit dans Health Connect les séances faites dans STZ Gym (type, début et fin). Rien de ce qui vient de Health Connect n\'est utilisé pour la publicité ni vendu. Tu peux révoquer l\'accès à tout moment dans les réglages de Health Connect.',
                ],
            },
            {
                title: 'Achats',
                paragraphs: ['L\'abonnement STZ Pro et les packs de gemmes sont vendus via Google Play. Le paiement est géré par Google ; nous ne recevons jamais de données de carte. RevenueCat reçoit le reçu d\'achat lié à l\'identifiant de ton compte et nous indique de débloquer Pro ou de créditer les gemmes.'],
            },
            {
                title: 'Diagnostic et statistiques d\'utilisation',
                paragraphs: ['Nous utilisons Firebase Crashlytics pour recevoir des rapports de plantage (données techniques de l\'appareil et de l\'erreur) et Google Analytics pour Firebase pour les statistiques d\'utilisation (événements comme une séance terminée, avec un identifiant d\'installation). L\'application n\'utilise pas l\'identifiant publicitaire.'],
            },
            {
                title: 'Autorisations de l\'appareil',
                items: [
                    'Caméra : uniquement pour lire les QR codes d\'amis et de séances partagées. Les images ne sont ni enregistrées ni envoyées.',
                    'Photos : uniquement quand tu choisis une image pour la carte de partage de course. L\'image n\'est pas envoyée à nos serveurs.',
                    'Notifications : rappels d\'entraînement, d\'eau et de repas programmés sur l\'appareil, et alertes push.',
                    'Health Connect : comme décrit ci-dessus, uniquement avec ton autorisation.',
                ],
            },
            {
                title: 'Ce que nous ne faisons pas',
                items: [
                    'Nous ne vendons pas tes données.',
                    'Nous n\'affichons pas de publicités.',
                    'Nous n\'utilisons pas tes données d\'entraînement ou de santé pour la publicité.',
                ],
            },
            {
                title: 'Qui traite les données',
                paragraphs: ['Les données en ligne sont traitées par Google (Firebase Authentication, Cloud Messaging, Crashlytics, Analytics et Google Play), par Supabase (la base de données et le serveur de l\'application) et par RevenueCat (achats). Ils ne traitent les données que pour faire fonctionner ces services.'],
            },
            {
                title: 'Conservation et suppression',
                paragraphs: [
                    'Les données du serveur sont conservées tant que ton compte existe. Quand tu supprimes ton compte, nous supprimons le compte de connexion, la copie synchronisée, toute la progression, la ligue, les amis, la guilde et les données d\'achat, ainsi que le client chez RevenueCat. Les données locales sont effacées de l\'appareil.',
                    'Les justificatifs d\'achat que la loi oblige à conserver restent chez Google Play. Les rapports de plantage et les statistiques d\'utilisation ne sont pas liés à ton adresse e-mail et sont conservés par Google selon la durée de conservation de Firebase.',
                ],
                link: 'deleteAccount',
            },
            {
                title: 'Bases juridiques (LGPD et RGPD)',
                items: [
                    'Exécution du contrat : compte, synchronisation, progression compétitive, fonctions sociales et achats, qui constituent le service que tu utilises.',
                    'Consentement : Health Connect et notifications, demandés sur l\'appareil et révocables à tout moment.',
                    'Intérêt légitime : rapports de plantage, statistiques d\'utilisation et prévention de la fraude et de la triche dans le classement.',
                    'Obligation légale : justificatifs d\'achat exigés par la loi.',
                    'Données de santé : les séances, le poids corporel et les résumés de fréquence cardiaque peuvent être considérés comme des données de santé. Nous ne les traitons qu\'avec ton consentement explicite (RGPD art. 9(2)(a) ; LGPD art. 11), que tu donnes quand tu choisis de les enregistrer ou de connecter Health Connect. Tu peux le retirer à tout moment en supprimant les données ou ton compte.',
                ],
            },
            {
                title: 'Transfert international',
                paragraphs: [
                    'Google, Supabase et RevenueCat peuvent stocker et traiter des données sur des serveurs situés hors du Brésil, par exemple aux États-Unis. Ces sociétés utilisent des clauses contractuelles et leurs propres mesures de sécurité pour protéger les données, et le transfert n\'a lieu que pour faire fonctionner les services décrits ci-dessus.',
                    'Si tu te trouves dans l\'Espace économique européen, au Royaume-Uni ou en Suisse, ces transferts reposent sur des décisions d\'adéquation (comme le EU–US Data Privacy Framework) ou sur les clauses contractuelles types de la Commission européenne utilisées par ces prestataires.',
                ],
            },
            {
                title: 'Tes droits',
                paragraphs: ['En vertu de la LGPD brésilienne (art. 18), du RGPD de l\'UE et du Royaume-Uni (art. 15–22) et de lois similaires là où tu vis, tu peux demander à tout moment :'],
                items: [
                    'La confirmation que nous traitons tes données, et l\'accès à celles-ci.',
                    'La rectification des données incomplètes, inexactes ou périmées.',
                    'L\'anonymisation, le blocage ou l\'effacement des données inutiles ou traitées de manière illicite.',
                    'La portabilité des données vers un autre prestataire.',
                    'L\'effacement des données et l\'information sur les destinataires avec lesquels elles sont partagées.',
                    'Le retrait du consentement et l\'information sur les conséquences d\'un refus.',
                    'La limitation du traitement et l\'opposition au traitement fondé sur l\'intérêt légitime.',
                    'Ne pas faire l\'objet d\'une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou t\'affectant de manière significative de façon similaire (l\'application n\'en prend aucune).',
                ],
                paragraphsAfter: ['Envoie ta demande à {email}. Nous répondons sous 15 jours. Tu peux aussi adresser une réclamation à l\'autorité brésilienne de protection des données (ANPD) ou à l\'autorité du lieu où tu vis (dans l\'UE, ton autorité nationale de protection des données ; en France, la CNIL).'],
            },
            {
                title: 'Enfants',
                paragraphs: ['STZ Gym n\'est pas destinée aux enfants de moins de 13 ans et nous ne collectons pas sciemment leurs données. Si tu connais le compte d\'un enfant, écris à {email} et nous le supprimerons.'],
            },
            {
                title: 'Contact',
                paragraphs: ['Questions ou demandes concernant tes données : {email}. Le responsable du traitement est STZ LABS, exploitée par StarzynhoBR (personne physique, Brésil).'],
            },
        ],
    },
    terms: {
        title: 'STZ Gym — Conditions d\'utilisation',
        description: 'Règles d\'utilisation de STZ Gym : compte, conduite, objets virtuels, abonnement et responsabilités.',
        intro: 'Ces conditions s\'appliquent à toute personne qui utilise STZ Gym, une application de STZ LABS. En utilisant l\'application, tu les acceptes ainsi que la Politique de confidentialité.',
        sections: [
            {
                title: 'Qui peut l\'utiliser',
                paragraphs: ['Tu dois avoir au moins 13 ans. Si tu as moins de 18 ans, utilise l\'application avec l\'autorisation d\'un parent ou d\'un tuteur, y compris pour les achats.'],
            },
            {
                title: 'Santé et entraînement',
                paragraphs: ['STZ Gym organise les entraînements, la nutrition et les progrès, mais ne constitue pas un conseil médical, nutritionnel ou sportif. Parle à un professionnel avant de commencer ou de modifier un entraînement ou un régime, respecte tes limites et arrête si tu ressens de la douleur ou un malaise. Les chiffres comme les calories, les charges suggérées et les objectifs sont des estimations.'],
            },
            {
                title: 'Ton compte',
                items: [
                    'Tu es responsable de ton compte Google et de ce qui en est fait.',
                    'Ton @nom d\'utilisateur, ton nom d\'affichage et le nom de ta guilde ne peuvent pas être offensants, usurper l\'identité de quelqu\'un d\'autre ni utiliser des noms réservés. Nous pouvons refuser, modifier ou supprimer les noms qui enfreignent cette règle.',
                    'Une personne, un compte : les comptes supplémentaires pour obtenir des récompenses, des cadeaux ou un avantage au classement ne sont pas autorisés.',
                ],
            },
            {
                title: 'Conduite',
                paragraphs: ['Le rang, la ligue, les guildes et les événements dépendent de vrais entraînements. Il est interdit de :'],
                items: [
                    'Enregistrer des séances ou des courses qui n\'ont pas eu lieu, ou gonfler les séries, les charges et les distances.',
                    'Utiliser des bots, des scripts, des applications modifiées ou des failles du système pour obtenir des pièces, des gemmes, de l\'XP ou une place.',
                    'Harceler, menacer ou insulter d\'autres utilisateurs, ou publier du contenu illégal ou inapproprié dans la Communauté.',
                ],
                paragraphsAfter: ['Tu peux signaler des noms et des guildes dans l\'application. Nous examinons les signalements et pouvons corriger des résultats, retirer des récompenses, ou suspendre ou fermer les comptes qui enfreignent ces règles.'],
            },
            {
                title: 'Pièces, gemmes et objets virtuels',
                items: [
                    'Les pièces, gemmes, thèmes, bordures, titres et autres objets sont une licence d\'utilisation à l\'intérieur de l\'application. Ils n\'ont aucune valeur monétaire, ne peuvent pas être échangés contre de l\'argent et ne peuvent pas être transférés vers un autre compte.',
                    'Les gemmes achetées sont traitées par Google Play. Si un achat est remboursé ou fait l\'objet d\'une rétrofacturation, les gemmes correspondantes sont retirées.',
                    'Les soldes ou objets reçus à cause d\'erreurs, de bugs ou de triche peuvent être corrigés.',
                    'Les prix, les récompenses et l\'équilibre du jeu peuvent changer pour garder la compétition équitable.',
                ],
            },
            {
                title: 'Abonnement STZ Pro',
                paragraphs: ['STZ Pro est un abonnement vendu via Google Play qui se renouvelle automatiquement à la fin de chaque période jusqu\'à ce que tu le résilies. Le prix et la période sont affichés dans la boutique avant l\'achat. Résilie dans Google Play > Paiements et abonnements ; Pro reste actif jusqu\'à la fin de la période déjà payée. Les remboursements suivent les règles de Google Play et le droit de la consommation qui s\'applique à toi.'],
            },
            {
                title: 'Contenu et propriété',
                paragraphs: ['L\'application, ses illustrations, ses noms et ses marques appartiennent à STZ LABS. Les données d\'entraînement que tu enregistres restent les tiennes. Les suggestions que tu envoies dans la Communauté peuvent être utilisées pour améliorer l\'application, sans obligation de paiement.'],
            },
            {
                title: 'Disponibilité',
                paragraphs: ['Nous faisons de notre mieux pour que l\'application fonctionne bien, mais elle peut présenter des bugs, des pauses de maintenance, ou des fonctions qui changent ou sont supprimées. Les données du mode invité restent uniquement sur l\'appareil ; connecte un compte pour les garder synchronisées.'],
            },
            {
                title: 'Responsabilité',
                paragraphs: ['Dans la mesure permise par la loi, STZ LABS n\'est pas responsable des blessures liées aux entraînements, de la perte de données conservées uniquement sur l\'appareil, ni des dommages indirects résultant de l\'utilisation de l\'application. Rien dans ces conditions ne limite les droits que le droit de la consommation te garantit.'],
            },
            {
                title: 'Résiliation',
                paragraphs: ['Tu peux arrêter d\'utiliser l\'application et supprimer ton compte quand tu veux. Nous pouvons suspendre ou fermer les comptes qui enfreignent ces conditions ; dans les cas graves, sans préavis.'],
                link: 'deleteAccount',
            },
            {
                title: 'Modifications et droit applicable',
                paragraphs: [
                    'Nous pouvons mettre à jour ces conditions. Les changements importants sont annoncés dans l\'application ou sur cette page, avec la nouvelle date ci-dessus. Continuer à utiliser l\'application après cela signifie que tu acceptes la nouvelle version.',
                    'Ces conditions sont régies par le droit brésilien, sans préjudice des protections impératives des consommateurs du pays où tu vis.',
                ],
            },
            {
                title: 'Contact',
                paragraphs: ['Questions sur ces conditions : {email}.'],
            },
        ],
    },
    deleteAccount: {
        title: 'STZ Gym — Supprimer ton compte',
        description: 'Comment supprimer ton compte STZ Gym et toutes les données qui y sont liées.',
        intro: 'Tu peux supprimer ton compte STZ Gym à tout moment. La suppression est définitive et ne peut pas être annulée.',
        sections: [
            {
                title: 'Dans l\'application',
                ordered: true,
                items: [
                    'Ouvre STZ Gym et va dans l\'onglet Profil.',
                    'Touche l\'icône d\'engrenage (Réglages).',
                    'En bas de l\'écran, touche Supprimer le compte.',
                    'Saisis SUPPRIMER pour confirmer. Si on te le demande, reconnecte-toi avec Google.',
                ],
            },
            {
                title: 'Sans l\'application',
                paragraphs: ['Si tu n\'as plus l\'application installée, envoie un e-mail à {email} depuis l\'adresse de ton compte Google, avec l\'objet "Supprimer compte STZ Gym". Si tu n\'as plus accès à cette adresse e-mail, indique ton @nom d\'utilisateur. Nous confirmons la suppression sous 30 jours.'],
            },
            {
                title: 'Ce qui est supprimé',
                items: [
                    'Ton compte de connexion (Firebase Authentication).',
                    'La copie synchronisée de tes données (entraînements, courses, nutrition, poids, objectifs et préférences).',
                    'Séances et courses envoyées, puissance, rang, attributs, ligue et historique des saisons, pièces, gemmes, achats, pass, missions, cadeaux, @nom d\'utilisateur, profil public, amis, blocages, guilde, pactes, défis, suggestions et jetons de notification (Supabase).',
                    'Ton client chez RevenueCat.',
                    'Les données de l\'application sur l\'appareil où tu as supprimé le compte.',
                ],
            },
            {
                title: 'Ce qui peut être conservé',
                paragraphs: ['Les justificatifs d\'achat que la loi oblige à conserver restent chez Google Play. Les rapports de plantage et les statistiques d\'utilisation ne sont pas liés à ton adresse e-mail et sont conservés par Google selon la durée de conservation de Firebase. Les données locales sur les autres appareils où tu as utilisé l\'application ne disparaissent que lorsque tu y désinstalles l\'application. En dehors de cela, rien de lié à ton compte n\'est conservé.'],
            },
        ],
    },
};

export default legal;
