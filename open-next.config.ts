import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import { withRegionalCache } from '@opennextjs/cloudflare/overrides/incremental-cache/regional-cache';
import memoryQueue from '@opennextjs/cloudflare/overrides/queue/memory-queue';

// Página pronta sai do R2 sem carregar o Next: é o que cabe nos 10 ms de CPU do plano grátis.
// O R2 fica longe do Brasil; a cópia regional responde de perto e se atualiza por trás a cada uso.
export default defineCloudflareConfig({ incrementalCache: withRegionalCache(r2IncrementalCache, { mode: 'long-lived' }), queue: memoryQueue, enableCacheInterception: true });
