/**
 * STZ Gym — Datenschutzerklärung, Nutzungsbedingungen und Kontolöschung (Deutsch).
 * Gleiche Struktur wie `en` in stzGymLegal.js. Bei Änderungen am Inhalt alle Sprachen aktualisieren.
 */

const legal = {
    nav: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen', deleteAccount: 'Konto löschen' },
    updatedLabel: 'Zuletzt aktualisiert',
    updated: '8. Dezember 2026',
    privacy: {
        title: 'STZ Gym — Datenschutzerklärung',
        description: 'Welche Daten STZ Gym verwendet, wo sie gespeichert werden und wie du sie löschen kannst.',
        intro: 'STZ Gym ist eine App für Training, Ernährung und gamifizierten Fortschritt von STZ LABS. Diese Seite erklärt, welche Daten die App verwendet, wofür, wo sie gespeichert werden und wie du sie löschen kannst.',
        sections: [
            {
                title: 'Ohne Konto (Gast)',
                paragraphs: ['Du kannst die App nutzen, ohne dich mit Google anzumelden. In diesem Modus bleiben deine Daten auf dem Gerät, die App erstellt eine anonyme Kennung, und für Online-Funktionen (Liga, Freunde, Gilde, Käufe) wirst du aufgefordert, ein Konto zu verbinden.'],
            },
            {
                title: 'Daten, die du in der App erfasst',
                paragraphs: ['Sie werden in der Datenbank auf deinem Gerät gespeichert und, wenn du dich mit Google anmeldest, zusätzlich in einer synchronisierten Kopie auf unserem Server (Supabase), damit du beim Handywechsel alles zurückbekommst:'],
                items: [
                    'Körperprofil: Geburtsdatum, Größe, Gewicht und Gewichtsverlauf, Geschlecht (optional) und Ziel.',
                    'Workouts: Trainingspläne, absolvierte Workouts, Sätze, Gewichte, Wiederholungen, Rekorde, Erfolge und Ziele.',
                    'Läufe: Datum, Dauer, Distanz, Pace, Kalorien und Höhenmeter. Die Strecke und die Orte, die du als sensibel markierst (z. B. Zuhause und Arbeit), bleiben auf dem Gerät und werden nie gesendet.',
                    'Ernährung: Profil, Mahlzeitenroutine, abgehakte Mahlzeiten, Wasser und Ernährungspräferenzen.',
                    'App-Einstellungen: Design, Sprache, Erinnerungen und Einstellungen.',
                ],
            },
            {
                title: 'Daten, die Online-Funktionen nutzen',
                paragraphs: ['Mit einem verbundenen Google-Konto:'],
                items: [
                    'Konto: Firebase Authentication übermittelt uns eine Konto-Kennung, deine E-Mail-Adresse und deinen Namen.',
                    'Wettbewerbsfortschritt: Abgeschlossene Workouts und Läufe (Übungen, Sätze, Zeiten, Dauer und Distanz) werden gesendet, damit der Server Power, Rang, Liga, Level, Serie, Missionen, Münzen und Gems berechnen und prüfen kann. Wir speichern außerdem die Zeitzone des Geräts, um Tage zur richtigen Zeit abzuschließen.',
                    'Öffentliches Profil: Anzeigename, @Benutzername, Level, Titel, Rang, Liga, Gilde, Rahmen, Cover und Karten-Highlights sind für andere Nutzer sichtbar. Unter Privatsphäre legst du fest, wer die Details sieht.',
                    'Soziales: Freundschaftsanfragen, Freundschaften und Sperren; die Gilden, Pakte, privaten Challenges, Boss-Gruppen und Raids, an denen du teilnimmst; der Aktivitäts-Feed mit Freunden.',
                    'Community: Vorschläge, Fehlerberichte und Stimmen, die du sendest, sowie Meldungen von Namen oder Gilden (mit einer Kopie des gemeldeten Inhalts zur Prüfung).',
                    'Push-Benachrichtigungen: das Geräte-Token in Firebase Cloud Messaging, für soziale Hinweise und Geschenke. Du kannst sie in den Einstellungen ausschalten.',
                ],
            },
            {
                title: 'Health Connect',
                paragraphs: [
                    'Wenn du es erlaubst, liest die App unter Android aus Health Connect deine Trainingseinheiten und deren Daten: Distanz, Schritte, Geschwindigkeit, Kalorien, Höhengewinn, Strecke und Herzfrequenz.',
                    'Importierte Läufe landen im Verlauf der App und auf der Teilen-Karte. Von der Herzfrequenz wird nur eine Zusammenfassung der Einheit (Anzahl der Messwerte, Durchschnitt, Maximum, Abdeckung und die Quell-App) an den Server gesendet, um das Verifiziert-Siegel zu vergeben; die Messwerte selbst verlassen das Gerät nie.',
                    'Wenn du die Option aktivierst, schreibt die App die in STZ Gym absolvierten Workouts (Typ, Start und Ende) in Health Connect. Nichts aus Health Connect wird für Werbung verwendet oder verkauft. Du kannst den Zugriff jederzeit in den Health-Connect-Einstellungen widerrufen.',
                ],
            },
            {
                title: 'Käufe',
                paragraphs: ['Das Abonnement STZ Pro und Gem-Pakete werden über Google Play verkauft. Die Zahlung wickelt Google ab; wir erhalten nie Kartendaten. RevenueCat erhält den mit deiner Konto-Kennung verknüpften Kaufbeleg und teilt uns mit, dass wir Pro freischalten oder die Gems gutschreiben sollen.'],
            },
            {
                title: 'Diagnose und Nutzungsstatistiken',
                paragraphs: ['Wir verwenden Firebase Crashlytics, um Absturzberichte zu erhalten (technische Geräte- und Fehlerdaten), und Google Analytics für Firebase für Nutzungsstatistiken (Ereignisse wie ein abgeschlossenes Workout, mit einer Installationskennung). Die App verwendet die Werbe-ID nicht.'],
            },
            {
                title: 'Geräteberechtigungen',
                items: [
                    'Kamera: nur zum Lesen von QR-Codes von Freunden und geteilten Workouts. Bilder werden weder gespeichert noch gesendet.',
                    'Fotos: nur, wenn du ein Bild für die Lauf-Teilen-Karte auswählst. Das Bild wird nicht an unsere Server gesendet.',
                    'Benachrichtigungen: auf dem Gerät geplante Erinnerungen für Workouts, Wasser und Mahlzeiten sowie Push-Hinweise.',
                    'Health Connect: wie oben beschrieben, nur mit deiner Erlaubnis.',
                ],
            },
            {
                title: 'Was wir nicht tun',
                items: [
                    'Wir verkaufen deine Daten nicht.',
                    'Wir zeigen keine Werbung.',
                    'Wir verwenden deine Trainings- oder Gesundheitsdaten nicht für Werbung.',
                ],
            },
            {
                title: 'Wer die Daten verarbeitet',
                paragraphs: ['Online-Daten werden von Google (Firebase Authentication, Cloud Messaging, Crashlytics, Analytics und Google Play), von Supabase (Datenbank und Server der App) und von RevenueCat (Käufe) verarbeitet. Sie behandeln die Daten nur, um diese Dienste zu betreiben.'],
            },
            {
                title: 'Speicherdauer und Löschung',
                paragraphs: [
                    'Serverdaten werden gespeichert, solange dein Konto besteht. Wenn du dein Konto löschst, löschen wir das Anmeldekonto, die synchronisierte Kopie, den gesamten Fortschritt, die Liga, Freunde, die Gilde und Kaufdaten sowie den Kunden bei RevenueCat. Lokale Daten werden vom Gerät gelöscht.',
                    'Kaufbelege, die gesetzlich aufbewahrt werden müssen, bleiben bei Google Play. Absturzberichte und Nutzungsstatistiken sind nicht mit deiner E-Mail-Adresse verknüpft und werden von Google gemäß der Firebase-Aufbewahrung gespeichert.',
                ],
                link: 'deleteAccount',
            },
            {
                title: 'Rechtsgrundlagen (LGPD und DSGVO)',
                items: [
                    'Vertragserfüllung: Konto, Synchronisierung, Wettbewerbsfortschritt, soziale Funktionen und Käufe, also der Dienst, den du nutzt.',
                    'Einwilligung: Health Connect und Benachrichtigungen, auf dem Gerät abgefragt und jederzeit widerruflich.',
                    'Berechtigtes Interesse: Absturzberichte, Nutzungsstatistiken sowie Verhinderung von Betrug und Schummeln im Ranking.',
                    'Rechtliche Verpflichtung: gesetzlich vorgeschriebene Kaufbelege.',
                    'Gesundheitsdaten: Workouts, Körpergewicht und Zusammenfassungen der Herzfrequenz können als Gesundheitsdaten gelten. Wir verarbeiten sie nur mit deiner ausdrücklichen Einwilligung (DSGVO Art. 9 Abs. 2 lit. a; LGPD Art. 11), die du erteilst, wenn du dich entscheidest, sie zu erfassen oder Health Connect zu verbinden. Du kannst sie jederzeit widerrufen, indem du die Daten oder dein Konto löschst.',
                ],
            },
            {
                title: 'Internationale Übermittlung',
                paragraphs: [
                    'Google, Supabase und RevenueCat können Daten auf Servern außerhalb Brasiliens speichern und verarbeiten, etwa in den Vereinigten Staaten. Diese Unternehmen setzen vertragliche Klauseln und eigene Sicherheitsmaßnahmen zum Schutz der Daten ein, und die Übermittlung erfolgt nur, um die oben beschriebenen Dienste zu betreiben.',
                    'Wenn du dich im Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befindest, stützen sich diese Übermittlungen auf Angemessenheitsbeschlüsse (wie das EU-US Data Privacy Framework) oder auf die Standardvertragsklauseln der Europäischen Kommission, die diese Anbieter verwenden.',
                ],
            },
            {
                title: 'Deine Rechte',
                paragraphs: ['Nach dem brasilianischen LGPD (Art. 18), der DSGVO der EU und des Vereinigten Königreichs (Art. 15–22) und ähnlichen Gesetzen an deinem Wohnort kannst du jederzeit Folgendes verlangen:'],
                items: [
                    'Bestätigung, dass wir deine Daten verarbeiten, und Auskunft über sie.',
                    'Berichtigung unvollständiger, unrichtiger oder veralteter Daten.',
                    'Anonymisierung, Sperrung oder Löschung nicht erforderlicher oder rechtswidrig verarbeiteter Daten.',
                    'Übertragbarkeit der Daten an einen anderen Anbieter.',
                    'Löschung der Daten und Information darüber, mit wem sie geteilt werden.',
                    'Widerruf der Einwilligung und Information über die Folgen einer verweigerten Einwilligung.',
                    'Einschränkung der Verarbeitung und Widerspruch gegen die auf berechtigtem Interesse beruhende Verarbeitung.',
                    'Nicht einer ausschließlich auf automatisierter Verarbeitung beruhenden Entscheidung unterworfen zu werden, die rechtliche Wirkung entfaltet oder dich in ähnlicher Weise erheblich beeinträchtigt (die App trifft keine).',
                ],
                paragraphsAfter: ['Sende deine Anfrage an {email}. Wir antworten innerhalb von 15 Tagen. Du kannst dich auch bei der brasilianischen Datenschutzbehörde (ANPD) oder bei der Behörde an deinem Wohnort beschweren (in der EU bei deiner nationalen Datenschutzaufsichtsbehörde).'],
            },
            {
                title: 'Kinder',
                paragraphs: ['STZ Gym richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine Daten von ihnen. Wenn du von einem Kinderkonto weißt, schreibe an {email}, und wir löschen es.'],
            },
            {
                title: 'Kontakt',
                paragraphs: ['Fragen oder Anfragen zu deinen Daten: {email}. Verantwortlich für die Datenverarbeitung ist STZ LABS, betrieben von StarzynhoBR (Einzelperson, Brasilien).'],
            },
        ],
    },
    terms: {
        title: 'STZ Gym — Nutzungsbedingungen',
        description: 'Regeln für die Nutzung von STZ Gym: Konto, Verhalten, virtuelle Gegenstände, Abonnement und Verantwortung.',
        intro: 'Diese Bedingungen gelten für alle, die STZ Gym nutzen, eine App von STZ LABS. Mit der Nutzung der App stimmst du ihnen und der Datenschutzerklärung zu.',
        sections: [
            {
                title: 'Wer die App nutzen darf',
                paragraphs: ['Du musst mindestens 13 Jahre alt sein. Wenn du unter 18 bist, nutze die App mit der Erlaubnis eines Elternteils oder Erziehungsberechtigten, auch für Käufe.'],
            },
            {
                title: 'Gesundheit und Training',
                paragraphs: ['STZ Gym organisiert Workouts, Ernährung und Fortschritt, ist aber keine medizinische, ernährungswissenschaftliche oder sportliche Beratung. Sprich mit einer Fachperson, bevor du ein Workout oder eine Diät beginnst oder änderst, respektiere deine Grenzen und brich ab, wenn du Schmerzen oder Unwohlsein spürst. Angaben wie Kalorien, vorgeschlagene Gewichte und Ziele sind Schätzwerte.'],
            },
            {
                title: 'Dein Konto',
                items: [
                    'Du bist für dein Google-Konto und für alles verantwortlich, was damit getan wird.',
                    'Dein @Benutzername, Anzeigename und Gildenname dürfen nicht beleidigend sein, sich nicht als jemand anderes ausgeben und keine reservierten Namen verwenden. Wir können Namen, die gegen diese Regel verstoßen, ablehnen, ändern oder entfernen.',
                    'Eine Person, ein Konto: Zusätzliche Konten, um Belohnungen, Geschenke oder einen Ranking-Vorteil zu erhalten, sind nicht erlaubt.',
                ],
            },
            {
                title: 'Verhalten',
                paragraphs: ['Rang, Liga, Gilden und Events hängen von echten Workouts ab. Nicht erlaubt ist:'],
                items: [
                    'Workouts oder Läufe zu erfassen, die nicht stattgefunden haben, oder Sätze, Gewichte und Distanzen aufzublähen.',
                    'Bots, Skripte, modifizierte Apps oder Systemfehler zu nutzen, um Münzen, Gems, XP oder Platzierungen zu erhalten.',
                    'Andere Nutzer zu belästigen, zu bedrohen oder zu beleidigen oder illegale oder unangemessene Inhalte in der Community zu veröffentlichen.',
                ],
                paragraphsAfter: ['Du kannst Namen und Gilden in der App melden. Wir prüfen Meldungen und können Ergebnisse korrigieren, Belohnungen zurücknehmen oder Konten sperren oder schließen, die gegen diese Regeln verstoßen.'],
            },
            {
                title: 'Münzen, Gems und virtuelle Gegenstände',
                items: [
                    'Münzen, Gems, Designs, Rahmen, Titel und andere Gegenstände sind eine Nutzungslizenz innerhalb der App. Sie haben keinen Geldwert, können nicht gegen Geld eingetauscht und nicht auf ein anderes Konto übertragen werden.',
                    'Gekaufte Gems werden von Google Play abgewickelt. Wenn ein Kauf erstattet oder rückbelastet wird, werden die entsprechenden Gems entfernt.',
                    'Guthaben oder Gegenstände, die durch Fehler, Bugs oder Schummeln erhalten wurden, können korrigiert werden.',
                    'Preise, Belohnungen und die Spielbalance können sich ändern, um den Wettbewerb fair zu halten.',
                ],
            },
            {
                title: 'Abonnement STZ Pro',
                paragraphs: ['STZ Pro ist ein über Google Play verkauftes Abonnement, das sich am Ende jedes Zeitraums automatisch verlängert, bis du kündigst. Preis und Zeitraum werden vor dem Kauf im Store angezeigt. Kündige unter Google Play > Zahlungen & Abos; Pro bleibt bis zum Ende des bereits bezahlten Zeitraums aktiv. Erstattungen richten sich nach den Regeln von Google Play und dem für dich geltenden Verbraucherrecht.'],
            },
            {
                title: 'Inhalte und Eigentum',
                paragraphs: ['Die App, ihre Grafiken, Namen und Marken gehören STZ LABS. Die Trainingsdaten, die du erfasst, bleiben deine. Vorschläge, die du in der Community sendest, dürfen zur Verbesserung der App genutzt werden, ohne Zahlungsverpflichtung.'],
            },
            {
                title: 'Verfügbarkeit',
                paragraphs: ['Wir geben unser Bestes, damit die App gut funktioniert, aber sie kann Fehler, Wartungspausen oder Funktionen haben, die sich ändern oder entfallen. Daten im Gastmodus bleiben nur auf dem Gerät; verbinde ein Konto, um sie synchron zu halten.'],
            },
            {
                title: 'Haftung',
                paragraphs: ['Soweit gesetzlich zulässig, haftet STZ LABS nicht für Verletzungen durch Workouts, für den Verlust von Daten, die nur auf dem Gerät gespeichert sind, oder für indirekte Schäden durch die Nutzung der App. Nichts in diesen Bedingungen schränkt die Rechte ein, die dir das Verbraucherrecht gewährt.'],
            },
            {
                title: 'Beendigung',
                paragraphs: ['Du kannst die Nutzung der App jederzeit beenden und dein Konto löschen. Wir können Konten, die gegen diese Bedingungen verstoßen, sperren oder schließen; in schweren Fällen ohne vorherige Ankündigung.'],
                link: 'deleteAccount',
            },
            {
                title: 'Änderungen und anwendbares Recht',
                paragraphs: [
                    'Wir können diese Bedingungen aktualisieren. Wichtige Änderungen werden in der App oder auf dieser Seite mit dem neuen Datum oben bekannt gegeben. Wenn du die App danach weiter nutzt, akzeptierst du die neue Fassung.',
                    'Für diese Bedingungen gilt brasilianisches Recht, unbeschadet der zwingenden Verbraucherschutzvorschriften des Landes, in dem du lebst.',
                ],
            },
            {
                title: 'Kontakt',
                paragraphs: ['Fragen zu diesen Bedingungen: {email}.'],
            },
        ],
    },
    deleteAccount: {
        title: 'STZ Gym — Konto löschen',
        description: 'So löschst du dein STZ-Gym-Konto und alle damit verknüpften Daten.',
        intro: 'Du kannst dein STZ-Gym-Konto jederzeit löschen. Die Löschung ist endgültig und kann nicht rückgängig gemacht werden.',
        sections: [
            {
                title: 'In der App',
                ordered: true,
                items: [
                    'Öffne STZ Gym und gehe zum Tab Profil.',
                    'Tippe auf das Zahnrad-Symbol (Einstellungen).',
                    'Tippe am Ende des Bildschirms auf Konto löschen.',
                    'Gib LÖSCHEN zur Bestätigung ein. Wenn du dazu aufgefordert wirst, melde dich erneut mit Google an.',
                ],
            },
            {
                title: 'Ohne die App',
                paragraphs: ['Wenn du die App nicht mehr installiert hast, sende eine E-Mail an {email} von der Adresse deines Google-Kontos mit dem Betreff "STZ Gym Konto löschen". Wenn du keinen Zugriff mehr auf diese E-Mail-Adresse hast, gib deinen @Benutzernamen an. Wir bestätigen die Löschung innerhalb von 30 Tagen.'],
            },
            {
                title: 'Was gelöscht wird',
                items: [
                    'Dein Anmeldekonto (Firebase Authentication).',
                    'Die synchronisierte Kopie deiner Daten (Workouts, Läufe, Ernährung, Gewicht, Ziele und Einstellungen).',
                    'Gesendete Workouts und Läufe, Power, Rang, Attribute, Liga und Saisonverlauf, Münzen, Gems, Käufe, Pass, Missionen, Geschenke, @Benutzername, öffentliches Profil, Freunde, Sperren, Gilde, Pakte, Challenges, Vorschläge und Benachrichtigungs-Tokens (Supabase).',
                    'Dein Kunde bei RevenueCat.',
                    'Die App-Daten auf dem Gerät, auf dem du das Konto gelöscht hast.',
                ],
            },
            {
                title: 'Was gespeichert bleiben kann',
                paragraphs: ['Kaufbelege, die gesetzlich aufbewahrt werden müssen, bleiben bei Google Play. Absturzberichte und Nutzungsstatistiken sind nicht mit deiner E-Mail-Adresse verknüpft und werden von Google gemäß der Firebase-Aufbewahrung gespeichert. Lokale Daten auf anderen Geräten, auf denen du die App genutzt hast, verschwinden erst, wenn du die App dort deinstallierst. Darüber hinaus bleibt nichts gespeichert, was mit deinem Konto verknüpft ist.'],
            },
        ],
    },
};

export default legal;
