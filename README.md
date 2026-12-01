# Pílula do Autoconhecimento

Primeira seção responsiva pronta para GitHub Pages. HTML, CSS, JavaScript e assets separados. Não precisa instalar dependências nem executar build.

## Arquivos

- `index.html`: estrutura da seção.
- `assets/css/style.css`: posições, estilos e animações desktop/mobile.
- `assets/js/main.js`: preparação da cascata e configuração do botão.
- `config.js`: endereço de destino do botão.
- `assets/images/`: fundos, pessoa com transparência e título separado em PÍL e ULA.
- `assets/fonts/`: Montserrat local e licença de uso.
- `assets/source/`: PNGs originais da pessoa e do título.
- `assets/manifest.json`: origens, dimensões e coordenadas dos assets.

## Botão

Preencha `inscricaoUrl` em `config.js` com o endereço completo de inscrição, checkout ou WhatsApp. O destino não foi informado; enquanto estiver vazio, o botão permanece visível e não navega.

## Animação

PÍL → ULA → DO AUTOCONHECIMENTO → descrição → botão. Entrada de baixo para cima com desfoque e opacidade. A pessoa permanece à frente das letras. O swipe do botão funciona somente em desktop com mouse. A preferência do sistema por movimento reduzido desativa as animações.

Montserrat está incluída localmente, sem dependência do Google Fonts. Sem JavaScript, a seção continua visível.

## GitHub Pages

Envie o conteúdo deste pacote para a raiz do repositório, incluindo `index.html`, `config.js`, `.nojekyll` e `assets/`.

Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta **/(root)** e salve.

[Instruções oficiais do GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Verificação

Arquivos JavaScript passaram pela verificação de sintaxe. O servidor local respondeu HTTP 200; caminhos locais e integridade dos assets foram checados. A prévia visual no navegador ficou pendente porque o acesso ao servidor local foi bloqueado. Este pacote não foi enviado a um repositório remoto.
