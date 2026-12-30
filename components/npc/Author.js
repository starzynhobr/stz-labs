import Character from './Character';
import pt from './pt.json';
import en from './en.json';
import es from './es.json';
import de from './de.json';
import fr from './fr.json';
import it from './it.json';

const translations = { pt, en, es, de, fr, it };

export default function Author({ locale }) {
    return (
        <Character key={locale} locale={locale} text={translations[locale]} />
    );
}
