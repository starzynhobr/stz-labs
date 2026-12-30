# Wallpapers

A coleção em `data/wallpapers.mjs` alimenta a home, o catálogo e o sitemap.
Cada idioma usa `/{locale}/wallpapers/{slug}`. O parâmetro opcional `?format=mobile` ou `?format=desktop` seleciona a versão. Sem parâmetro, a largura da tela define a primeira aba disponível.

## Desenvolvimento

Execute `node scripts/wallpapers.mjs` antes do build para copiar os originais de `../stz-wallpapers/videos` ou passe a pasta de vídeos como primeiro argumento. O script confere os tamanhos e prepara `public/downloads/wallpapers`, ignorada pelo Git. As prévias em `public/videos/home` e `public/videos/mobile` ficam no repositório.

## Produção

Para GitHub Releases, anexe os MP4 gerados pelo script a uma release pública mantendo os nomes. Configure `WALLPAPER_ASSET_BASE` na Vercel com a URL da pasta, por exemplo `https://github.com/starzynhobr/stz-labs/releases/download/wallpapers-v1/`. Também pode ser um bucket HTTPS que devolva os arquivos com Content-Disposition attachment. Verifique os links e faça um novo build. A página é estática. Sem essa variável, a Vercel omite os botões dos MP4 e conserva os links do Workshop.

O evento `Wallpaper download` no Vercel Analytics registra a intenção de baixar por slug e formato. O servidor de arquivos é a fonte para medir transferências realizadas.
