# DevCity · sessões do site

O contador fica desligado por padrão. Para ativar, configure DEVCITY_VISITS=1 no build e no servidor, além de um dos pares de credenciais já aceitos em lib/redis.js. A rota GET /api/devcity/visits publica apenas o total acumulado. Na Cloudflare, DEVCITY_VISITS vai em `vars` no wrangler.jsonc e no ambiente do build (publicar.yml). Configure VITE_DEVCITY_VISITS_URL no jogo para apontar para a URL completa dessa rota.

O cliente envia POST ao navegar com a página visível. Um cookie HttpOnly, de valor constante 1, é renovado por 30 minutos e limitado à rota de visitas. Ele reduz contagens repetidas de páginas e abas. O Redis guarda apenas um contador, devcity:visits:v1. O contador não registra visitas com DNT ou GPC ativos.

O total é uma estimativa de sessões para a paisagem do jogo. Cookies bloqueados, tráfego automatizado e múltiplos dispositivos podem afetá-lo. Não trate o número como usuários únicos verificados ou base para recompensas monetárias.

