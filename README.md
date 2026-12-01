# Pílula do Autoconhecimento — GitHub Pages

Pacote no mesmo padrão dos projetos anteriores: a pasta de publicação é docs/.

## Enviar ao GitHub

1. Extraia o ZIP.
2. Envie a pasta docs inteira para a raiz do repositório. A raiz deve mostrar docs; dentro dela devem aparecer index.html e assets.
3. Mantenha a publicação em Settings → Pages → Deploy from a branch → main → /docs.
4. Faça o commit e aguarde a nova execução do GitHub Pages.

Não envie o arquivo ZIP como conteúdo do site. Não crie uma pasta pilula-github-corrigido envolvendo docs dentro do repositório. Não é necessário apagar outros arquivos do repositório para publicar esta pasta.

## Estrutura

    docs/
      .nojekyll
      index.html
      assets/
        css/style.css
        js/config.js
        js/app.js
        images/
        fonts/
        source/
        manifest.json

O erro da imagem era: No such file or directory @ dir_chdir - /github/workspace/docs. O pacote anterior continha index.html na raiz e não possuía docs/. Este pacote inclui a pasta que a configuração existente procura.

## Botão

Preencha inscricaoUrl em docs/assets/js/config.js com o link de inscrição, checkout ou WhatsApp. Enquanto estiver vazio, o botão aparece e não navega.

## Conteúdo preservado

A primeira seção mantém as imagens desktop e mobile, o título separado atrás da pessoa, a sequência PÍL → ULA → DO AUTOCONHECIMENTO → descrição → botão, a entrada de baixo para cima com desfoque, o swipe no desktop com mouse e a Montserrat local. A preferência por movimento reduzido desativa as animações.

O arquivo docs/.nojekyll acompanha a publicação estática. Todos os recursos usam caminhos relativos compatíveis com o endereço do repositório.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Este pacote foi validado localmente e ainda não foi enviado a um repositório remoto. A implantação deve ser confirmada no GitHub após o envio.
