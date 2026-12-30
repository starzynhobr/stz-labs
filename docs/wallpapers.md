# Wallpapers

A coleção em `data/wallpapers.mjs` alimenta a home, o catálogo e o sitemap.
Cada idioma usa `/{locale}/wallpapers/{slug}`. O parâmetro opcional `?format=mobile` ou `?format=desktop` seleciona a versão. Sem parâmetro, a largura da tela define a primeira aba disponível.

## Desenvolvimento

Execute `node scripts/wallpapers.mjs` antes do build para copiar os originais de `../stz-wallpapers/videos` ou passe a pasta de vídeos como primeiro argumento. O script confere os tamanhos e prepara `public/downloads/wallpapers`, ignorada pelo Git. As prévias em `public/videos/home` e `public/videos/mobile` ficam no repositório.

## Produção

Na Vercel, o catálogo usa a release pública wallpapers-v1 do repositório starzynhobr/stz-labs. Para trocar de release ou usar um bucket HTTPS, defina WALLPAPER_ASSET_BASE com a URL da pasta e faça um novo build. Mantenha os nomes dos MP4. O endereço curto /wallpapers segue o idioma do navegador.

O evento `Wallpaper download` no Vercel Analytics registra a intenção de baixar por slug e formato. O servidor de arquivos é a fonte para medir transferências realizadas.
