/**
 * Downloads passam por uma página de agradecimento antes do arquivo.
 * O pedido de apoio vem depois da entrega, não antes.
 */
export const downloadPath = (locale, slug) => `/${locale}/download?app=${slug}`;

/**
 * URL do instalador. Um link fixo `releases/latest/download/<arquivo>` do projeto vence a URL
 * da API: o GitHub resolve na hora, então nunca aponta para uma release apagada ou ainda em
 * cache. A API (release) fica para mostrar a versão e o tamanho.
 */
export function resolveDownloadUrl(project, release) {
    if (project?.downloadHref?.includes('/releases/latest/download/')) return project.downloadHref;
    return release?.downloadUrl || project?.downloadHref || null;
}
