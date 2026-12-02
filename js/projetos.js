/* =========================================================
   Nexo WebStudio — Repertório de sites
   >>> PARA ADICIONAR UM SITE NOVO: acrescente um objeto na lista abaixo. <<<

   Campos:
     titulo     (texto)  nome do projeto
     categoria  (texto)  usada nos filtros (ex.: "Academia")
     descricao  (texto)  1 ou 2 frases
     imagem     (texto)  caminho da captura, ex.: "assets/projetos/academia-x.webp"  | null = placeholder
     url        (texto)  link do site publicado | null = ainda sem link
     status     "publicado" ou "em-breve"

   Os itens abaixo são PLACEHOLDERS. Troque pelos projetos reais.
   ========================================================= */
window.PROJETOS = [
  {
    titulo: "Site de Ateliê",
    categoria: "Serviços",
    descricao: "Site de pedidos de costura, bonecas, panos, e serviços da Didja ateliê.",
    imagem: "assets/projetos/didja-atelie.webp",
    url: "https://didja-atelie.netlify.app/",
    status: "publicado"
  },
  {
    titulo: "Projeto de exemplo 02",
    categoria: "Comércio local",
    descricao: "Espaço reservado para um site de comércio.",
    imagem: null,
    url: null,
    status: "em-breve"
  },
  {
    titulo: "Projeto de exemplo 03",
    categoria: "Serviços",
    descricao: "Espaço reservado para um site de prestação de serviços.",
    imagem: null,
    url: null,
    status: "em-breve"
  }
];
