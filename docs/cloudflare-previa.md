# Site na Cloudflare

No ar desde 01/01/2027 em **https://stzlabs.com**. **https://tropa.stzlabs.com** é só um atalho para a página do jogo; nele responde apenas o `feed.json`, que o launcher 1.0.0 lê: Worker `stz-labs-previa`, cache no bucket `stz-labs-previa-cache`. A Vercel continua publicada, sem receber visitas do domínio.

## Comandos

```bash
npm run cf:build
npx opennextjs-cloudflare populateCache local && npm run cf:local   # http://127.0.0.1:8799
node tests/cloudflare-compara.mjs http://127.0.0.1:3390 http://127.0.0.1:8799
npx opennextjs-cloudflare deploy                                    # publica; pede autorização antes
```

`tests/cloudflare-apoio.mjs` faz os serviços de mentira: índice válido, adulterado ou fora, estado do jogo, Redis e Discord.

## O que foi adaptado

| Ponto | Solução |
|---|---|
| Assinatura da versão | A chave JWK vai direto para `verify`; vale nos dois runtimes |
| `redirect: 'error'` | Flag `fetch_redirect_error` |
| Versão e estado atrasados | O cache de fetch somava com o da página. O endereço agora muda por intervalo, e a página refeita lê o valor atual |
| Links do Gym | Uma página-modelo pronta por tipo e idioma; o Worker troca o id. Imagem de prévia fixa em `public/images/gym/links`, feita por `scripts/gym-capas.mjs`. Nome da pessoa segue no título |
| Download dos apps | `/download?app=x` virou uma página pronta por app, refeita a cada 15 min |
| Curtidas e enquetes | Rodam direto no Worker, sem carregar o Next |
| Lançamentos do GitHub | Aparecem sozinhos em até 15 min; antes dependiam do aviso expirar o cache |
| Devlog | Sem disco no Worker: o build guarda os publicados em `data/games/devlog.json`. Rascunho não entra |
| Wallpapers | `WALLPAPER_ASSET_BASE` aponta para o release do GitHub |
| Limite por IP | `CF-Connecting-IP`, só na Cloudflare |
| Vídeos | `cloudflare/worker.js` responde 206; só os `.mp4` passam pelo Worker |
| Imagens | Sem otimizador: saem direto como arquivo estático, que não conta como pedido |
| Analytics e Speed Insights | Trocados pelo Cloudflare Web Analytics, grátis, que se liga no painel da Cloudflare. CSP e política de privacidade já acompanham |
| IndexNow | `cf:publicar` avisa no fim. O gatilho da Vercel continua no lugar |
| Buscadores | `noindex` em qualquer endereço que não seja stzlabs.com |
| Escritas | POST em `/api/*` só vale em stzlabs.com; fora dele responde 503 |

## Limites

- `revalidateTag` não funciona aqui. O aviso do GitHub ainda manda a mensagem ao Discord; a página se atualiza pelo prazo.
- O OpenNext trata o proxy em Node como experimental.
- Plano grátis: 100 mil pedidos ao Worker por dia e 10 ms de CPU por pedido. Arquivo estático não conta.

## Medido no ar, plano grátis, 01/01/2027

CPU lida com `node scripts/cloudflare-cpu.mjs 25` e `1 --mapa`. O registro mostra parte dos pedidos; os códigos contam todos.

| O quê | CPU | Resultado |
|---|---|---|
| Páginas prontas | 3 a 8 ms; a primeira depois de ociosa, 20 a 40 ms | 297 de 297 do sitemap |
| Links do Gym | 4 a 6 ms (eram 290, com 503) | 75 de 75 |
| Curtidas e estado do servidor | 1 ms | ok |
| Refazer páginas vencidas, todas de uma vez | até 241 ms | nenhuma visita com erro; 70 de 70 conferidas ficaram em dia |

O limite oficial é 10 ms, e a Cloudflare tolera picos ocasionais. Tráfego muito maior que o medido pode voltar a encontrar o limite.

## Virada de stzlabs.com

**Feita em 01/01/2027.** stzlabs.com e www respondem pela Cloudflare. Conferido no domínio real: 297 de 297 páginas do sitemap, 40 de 40 links do Gym, nenhum erro no registro do Worker, curtidas lendo o mesmo banco, MX igual.

Os posts de versão no Discord foram religados em 01/01/2027, com segredo novo nos cinco webhooks do GitHub. Só os dois `TELEGRAM_*` ficaram de fora: são opcionais. A Vercel fica ligada como volta. Os passos abaixo são os que foram seguidos.

1. Segredos no Worker, com `npx wrangler secret put <NOME> --name stz-labs-previa`. Na Vercel eles são só de escrita: o valor sai do serviço de origem, não de lá.
   - Já no Worker: os quatro `DISCORD_FEEDBACK_*`, vindos de `stz-labs/.env.local`.
   - Antes da virada: `KV_REST_API_URL` e `KV_REST_API_TOKEN` (banco das curtidas), `GITHUB_TOKEN` (só leitura de repositórios públicos).
   - Podem vir depois: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GITHUB_RELEASES_WEBHOOK_SECRET` e os cinco `DISCORD_RELEASES_*`. Até lá, lançamento novo não gera o post automático no Discord.
2. `npm run cf:publicar`: compila como stzlabs.com, liga as rotas e, se a Cloudflare já responde pelo domínio, avisa o IndexNow. Sem a nuvem laranja, ainda não muda nada para o visitante.
3. No DNS da Cloudflare, ligar a nuvem laranja em `stzlabs.com` e `www`. Não mexer em MX.
4. Conferir: `node tests/cloudflare-compara.mjs https://stzlabs.com`.

**Voltar:** desligar a nuvem laranja. O registro continua apontando para a Vercel, que segue no ar.

Depois da virada, push na `main` continua publicando só na Vercel. Para o público ver, rode `npm run cf:publicar`.

## Um site só

O projeto continua o mesmo: Next.js, `app/`, `components/`, `content/`, `dictionaries/`. Tela nova se cria como antes e testa com `npm run dev`. A pasta `cloudflare/` e os scripts `cf:*` são só a embalagem.

Duas regras para caber no plano grátis:
- Página precisa ficar pronta no build (`generateStaticParams`), não ser montada a cada visita.
- Imagem gerada por código (`ImageResponse`) vira arquivo em `public/`.

A Vercel não publica mais sozinha (`vercel.json`); a última versão dela fica parada, como volta.

A pasta de trabalho é só `stz-labs`, na `main`. Ela tem `.env.local`, então `cf:publicar` se recusa a rodar ali: quem publica é o GitHub.

Publicação: `.github/workflows/publicar.yml` publica a cada push na `main`. Precisa dos segredos `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no GitHub.

Textos dos jogos: `content/games/<jogo>/<idioma>.js`, com as mesmas chaves nos seis idiomas.
