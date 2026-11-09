# Site da Cooperativa Ecolimpo

Site oficial da **Cooperativa de Trabalho de Catadores Ecolimpo**, de São Sebastião (DF):
<https://www.cooperaecolimpo.com.br>

O site apresenta a cooperativa, os dias e turnos da coleta seletiva (parceria com o SLU),
o atendimento a condomínios, a educação ambiental e como se tornar sócio-cooperado.
Os contatos são feitos pelo WhatsApp.

Ele é feito com **React** e montado pelo **Vite**. A hospedagem é na **Vercel**.

---

## 1. Instalar (só na primeira vez)

Você precisa de dois programas no computador:

- **Git** — para baixar o projeto: <https://git-scm.com/download/win>
- **Node.js (versão LTS)** — para rodar o site: <https://nodejs.org>

Depois, abra o terminal e rode, um de cada vez:

```bash
git clone https://github.com/fabiorodrigueslima/siteEcolimpo.git
cd siteEcolimpo
npm install
```

O `npm install` baixa as ferramentas do projeto para a pasta `node_modules`.
Não é preciso criar arquivo `.env`: o site não usa senhas nem chaves.

## 2. Rodar no computador

```bash
npm run dev
```

Abra no navegador o endereço que aparecer (normalmente <http://localhost:5173>).
As mudanças nos arquivos aparecem na hora. Para parar, aperte **Ctrl + C** no terminal.

> Se o Windows disser que "a execução de scripts está desabilitada", use `npm.cmd run dev`.

## 3. Conferir antes de publicar

```bash
npm run build
npm test
npm run lint
```

- `npm run build` monta a versão final do site na pasta `build/`.
- `npm test` roda as verificações automáticas.
- `npm run lint` revisa o código.

Se os três terminarem sem erro, está pronto para publicar.

## 4. Publicar

O site é publicado pela **Vercel**, a partir deste repositório no GitHub.

1. Trabalhe em uma branch separada (nunca direto na `main`).
2. Envie a branch para o GitHub (`git push`) e abra um *pull request*.
3. Confira a versão de teste (*preview*) que a Vercel gera para a branch.
4. Junte o *pull request* na `main`. A Vercel publica a `main` no endereço oficial.

> Confirme no painel da Vercel (Project → Settings → Git) que o projeto está ligado
> a este repositório e que a branch de produção é a `main`.

### Estatísticas de visitas

O site usa o **Vercel Web Analytics**. Para ver os números:
painel da Vercel → projeto → **Analytics**. Na primeira vez é preciso clicar em **Enable**.

Cada clique em um botão do WhatsApp gera o evento **"Clique no WhatsApp"**, com a página
e o botão. Os eventos aparecem na aba **Events** (recurso dos planos pagos da Vercel).

## 5. Onde atualizar as informações

| O que mudar | Arquivo |
|---|---|
| **Números da seção "Nosso impacto"** (toneladas, cooperados, casas e período) | `src/data/impacto.js` |
| Telefone, WhatsApp, e-mail, endereço, Facebook | `src/data/site.js` |
| Regiões atendidas (lista da página inicial) | `src/data/site.js` (`areasServed`) |
| Dias e turnos da coleta (tabela do SLU) | `src/pages/SLU.jsx` (lista `horarios`) |
| Textos de cada página | `src/pages/` (um arquivo por página) |
| Cores, tamanhos e espaçamentos | `src/styles/style.css` |
| Fotos | `src/assets/fotos/` (formato WebP) |
| Imagem que aparece ao compartilhar o link | `public/og-ecolimpo.jpg` |

### Como atualizar os números do "Nosso impacto"

Abra `src/data/impacto.js`. Troque apenas o texto entre aspas:

```js
periodo: "Dados de outubro de 2025 a setembro de 2026.",
numeros: [
  { valor: "Mais de 400 toneladas", descricao: "de material reciclável vendidas em 1 ano" },
  ...
],
```

Use somente números confirmados pela cooperativa e atualize também o período.
Depois, rode `npm run build` e `npm test`.

## 6. Organização das pastas

```
src/
  pages/        uma página do site por arquivo (Home, SLU, Condomínio...)
  components/   partes repetidas: menu, rodapé, botão e formulário do WhatsApp
  data/         informações que mudam: contatos (site.js) e números (impacto.js)
  assets/fotos/ fotos usadas no site
  styles/       visual do site (style.css)
public/         logos, ícones, sitemap e imagem de compartilhamento
scripts/        prepara a versão final para o Google (pré-renderização)
tests/          verificações automáticas
```

## 7. Informações que ainda faltam

O arquivo `DADOS_PENDENTES.md` lista o que a cooperativa ainda precisa confirmar
antes de publicar (por exemplo: autorização de parceiros e data de fundação).
Não publique dados sem fonte e autorização.
