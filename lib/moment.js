/**
 * O cache de fetch devolve o valor vencido e só depois busca o novo. Somado ao da página, uma mudança levaria duas
 * rodadas para aparecer. Com o endereço mudando a cada intervalo, a página refeita já lê o que está no ar.
 */
export const moment = (seconds) => `t=${Math.floor(Date.now() / 1000 / seconds)}`;
