import { revalidateTag } from 'next/cache';
import { releaseCacheTag } from '../../../lib/github';
import { handleReleaseHook } from '../../../lib/releaseHook';

export const dynamic = 'force-dynamic';

// 'max' marca como vencido: a próxima visita ainda recebe a página antiga e dispara a nova. Com
// { expire: 0 } a página some do cache e, com dynamicParams = false, responde 404.
const refresh = (repo) => revalidateTag(releaseCacheTag(repo), 'max');

export const POST = (request) => handleReleaseHook(request, { refresh });
