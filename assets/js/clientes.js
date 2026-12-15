/* =========================================================
   EMPRESAS CLIENTES — GO Alemanha
   ---------------------------------------------------------
   Para adicionar uma empresa:
     1. Salve o logo em assets/clientes/ (PNG ou SVG, fundo transparente,
        ~400px de largura).
     2. Acrescente uma linha { nome: "...", logo: "assets/clientes/arquivo.png" }.
   Enquanto o arquivo não existir, o card mostra o nome da empresa
   estilizado (a seção não quebra).
   ========================================================= */
window.GOA_CLIENTES = [
  { nome: "Ambev",               logo: "assets/clientes/ambev.png" },
  { nome: "Tour House",          logo: "assets/clientes/tour-house.png" },
  { nome: "Palucca University",  logo: "assets/clientes/palucca-university.png" },
  /* TODO: logo da Neon Studio Tattoo não encontrado com segurança na pesquisa — salvar em
     assets/clientes/neon-studio-tattoo.png e preencher o campo logo abaixo. */
  { nome: "Neon Studio Tattoo",  logo: "" },
  { nome: "Speakeasy Languages", logo: "assets/clientes/speakeasy-languages.png" },
  { nome: "HOOD7 GmbH & Co.",    logo: "assets/clientes/hood7.png" }
];
