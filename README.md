# Nexo WebStudio — Site institucional

Site estático (HTML + CSS + JavaScript puro) do estúdio **Nexo WebStudio**, Campinas/SP.
Sem banco de dados, sem build, sem dependências: abre direto no navegador e publica em qualquer hospedagem estática.

## Por que essa arquitetura?
- **Estático**: carrega rápido, é barato (hospedagem gratuita) e tem pouca superfície de ataque.
- **Sem React**: o site tem 2 páginas e pouca interatividade; um framework só adicionaria peso e complexidade.
- **Sem banco de dados / Supabase**: o formulário abre o WhatsApp com a mensagem pronta, então não há dado para guardar. Se um dia precisar (ex.: painel de leads), avalie o Supabase e documente a arquitetura antes.
- **Repertório orientado a dados**: os projetos ficam em `js/projetos.js`; a página é montada a partir dele.

## Estrutura de pastas
```
nexo-webstudio/
├── index.html          Página inicial
├── repertorio.html     Repertório de sites
├── css/styles.css      Todos os estilos (tokens no topo)
├── js/
│   ├── main.js         Menu, animações, rede do hero, formulário, WhatsApp
│   ├── projetos.js     << LISTA DE PROJETOS (edite aqui) >>
│   └── repertorio.js   Renderiza e filtra o repertório
├── assets/favicon.svg
├── robots.txt, sitemap.xml
├── netlify.toml        Cabeçalhos de segurança/cache (opcional)
└── README.md
```

## Rodar localmente
Opção 1: dê dois cliques em `index.html`.
Opção 2 (recomendada, simula um servidor real):
```bash
cd nexo-webstudio
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar (grátis)
**Netlify (mais simples):**
1. Acesse app.netlify.com → *Add new site* → *Deploy manually*.
2. Arraste a pasta `nexo-webstudio` inteira.
3. Pronto: o Netlify gera um link. Depois você pode ligar um domínio próprio.

**GitHub Pages / Cloudflare Pages:** também funcionam; basta apontar para a raiz do repositório.

### Antes de publicar com domínio próprio
Troque `https://SEU-DOMINIO.com.br` pelo domínio real em `index.html`, `repertorio.html`, `robots.txt` e `sitemap.xml`:
```bash
grep -rl "SEU-DOMINIO.com.br" . | xargs sed -i 's#https://SEU-DOMINIO.com.br#https://seudominio.com.br#g'
```
Depois, crie uma imagem 1200×630 (`assets/og-image.jpg`) e descomente a linha `og:image` em `index.html` para o link ficar bonito ao ser compartilhado.

## Serviços externos
| Serviço | Para quê | Custo |
|---|---|---|
| Hospedagem estática (Netlify, GitHub Pages ou Cloudflare Pages) | Colocar o site no ar | Gratuito |
| Registro de domínio (Registro.br para .com.br) | Endereço próprio | ~R$ 40/ano |
| Google Fonts | Fontes Space Grotesk e Inter | Gratuito |
| WhatsApp (wa.me) | Receber contatos | Gratuito |
| Google Search Console (opcional) | Acompanhar o Google | Gratuito |

## Manutenção
- **Adicionar site ao repertório:** edite `js/projetos.js`, copie um bloco `{ ... }`, preencha e salve. Coloque a captura em `assets/projetos/` (use `.webp`, ~800×500px) e informe o caminho em `imagem`. Use `status: "publicado"` + `url` para aparecer o botão "Ver site".
- **Trocar o número de WhatsApp:** `CONFIG.whatsapp` em `js/main.js` (formato `5519999999999`) e o texto "(19) 98921-6666" em `index.html`.
- **Cores:** variáveis no topo de `css/styles.css`.
- **Textos:** direto no HTML.

## Informações que ainda faltam (não foram inventadas)
- Domínio definitivo e logotipo próprio (o logo atual é uma proposta).
- Lista real de serviços e se há planos/preços (os serviços atuais são sugestões do segmento).
- Horário de atendimento e endereço (hoje aparece só "Campinas, SP").
- Projetos reais para o repertório (hoje são 3 placeholders).
- Instagram/redes sociais (o cliente informou que não tem).
- E-mail de contato, se desejado.

## Testes realizados
- Sintaxe de todos os `.js` (`node --check`): OK.
- HTML: IDs únicos, âncoras e arquivos linkados existem, `aria-*` apontam para IDs válidos, todos os campos têm `label`, 1 `h1` por página, `title`/`description`/`canonical`/`lang`/`viewport`: OK.
- Servidor local: 10 URLs respondem 200.
- Funcionais (jsdom): menu mobile (abre, Esc fecha, clique em link fecha); formulário (bloqueia vazio/curto, mostra erros, monta a mensagem e abre o WhatsApp certo com acentos e &); links `data-wa`; repertório (renderiza, filtra, contador, `aria-pressed`, bloqueio de URL `javascript:`, HTML no título não é interpretado): 25/25 OK.
- **Não testado ainda:** aparência real em celular/tablet/PC e Lighthouse. Abra o site em um celular e no computador e me diga o que ajustar.
