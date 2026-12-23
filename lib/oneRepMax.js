/** Mesma conta do app (Epley, em personal_records.dart); as outras duas só dão a faixa. */
export const MAX_REPS = 12;

export const LB_PER_KG = 2.2046226218;

const FORMULAS = {
    epley: (weight, reps) => weight * (1 + reps / 30),
    brzycki: (weight, reps) => (weight * 36) / (37 - reps),
    lombardi: (weight, reps) => weight * reps ** 0.1,
};

const PERCENTAGES = [100, 95, 90, 85, 80, 75, 70, 65, 60];

/** Menor salto comum de carga na barra: 2,5 kg ou 5 lb. */
const roundToPlate = (value, unit) => {
    const step = unit === 'lb' ? 5 : 2.5;
    return Math.round(value / step) * step;
};

/** Aceita "82,5" e "82.5"; devolve null para qualquer coisa que não seja carga válida. */
export const parseWeight = (raw) => {
    const text = String(raw).trim().replace(',', '.');
    if (!/^\d+(\.\d*)?$/.test(text)) return null;
    const value = Number(text);
    return value > 0 && value <= 2000 ? value : null;
};

export function estimateOneRepMax(weight, reps, unit) {
    if (!weight || !Number.isInteger(reps) || reps < 1 || reps > MAX_REPS) return null;

    // Uma repetição não é estimativa: a carga já é o máximo.
    const values = Object.values(FORMULAS).map((formula) => (reps === 1 ? weight : formula(weight, reps)));
    const [max] = values;

    return {
        max,
        low: Math.min(...values),
        high: Math.max(...values),
        table: PERCENTAGES.map((percent) => ({
            percent,
            weight: roundToPlate((max * percent) / 100, unit),
            reps: percent === 100 ? 1 : Math.round(30 * (100 / percent - 1)),
        })),
    };
}
