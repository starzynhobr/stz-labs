import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import memoryQueue from '@opennextjs/cloudflare/overrides/queue/memory-queue';

// Página pronta sai do R2 sem carregar o Next: é o que cabe nos 10 ms de CPU do plano grátis.
export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache, queue: memoryQueue, enableCacheInterception: true });
