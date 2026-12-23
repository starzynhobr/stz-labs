const STEP_MS = 48;
const START_MS = 350;

/**
 * Frase que se "digita" só com CSS: o texto já vem inteiro no HTML e ocupa o
 * espaço final, então nada pula e quem usa leitor de tela ouve a frase normal.
 */
export default function GymTypedHeadline({ lines, animate }) {
    if (!animate) return lines.map((line) => <span key={line} className="block">{line}</span>);

    const total = lines.join('').length;
    const lineStart = lines.map((_, index) => lines.slice(0, index).join('').length);

    return (
        <>
            <span className="sr-only">{lines.join(' ')}</span>
            {lines.map((line, lineIndex) => (
                <span key={line} aria-hidden="true" className="block">
                    {[...line].map((char, index) => {
                        const position = lineStart[lineIndex] + index;
                        return (
                            <span
                                key={index}
                                className={`gym-type-char ${position === total - 1 ? 'gym-type-last' : ''}`}
                                style={{ '--type-delay': `${START_MS + position * STEP_MS}ms`, '--type-step': `${STEP_MS}ms` }}
                            >
                                {char}
                            </span>
                        );
                    })}
                </span>
            ))}
        </>
    );
}
