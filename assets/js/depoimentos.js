/* =========================================================
   DEPOIMENTOS — GO Alemanha
   ---------------------------------------------------------
   Para adicionar um depoimento, copie um bloco { ... } e cole
   no lugar desejado da lista (a ordem aqui é a ordem no carrossel).

   Campos:
     fonte     "google" (avaliação do Google) ou "whatsapp" (mensagem recebida)
     nome      nome exatamente como aparece na avaliação
     iniciais  letra(s) do avatar quando não houver foto
     cor       cor de fundo do avatar (opcional)
     foto      caminho da foto, ex.: "assets/img/depo-fulana.webp" (opcional)
     estrelas  1 a 5 (só para "google")
     data      ex.: "março de 2026" (opcional — evite "há 2 meses", envelhece)
     guia      true se a pessoa for "Local Guide" no Google (opcional)
     texto     o depoimento. Use \n\n para separar parágrafos.
   ========================================================= */
window.GOA_DEPOIMENTOS = [
  {
    fonte: "google",
    nome: "Luiza Zilio",
    iniciais: "L",
    cor: "#3a7bd5",
    foto: "",
    estrelas: 5,
    data: "",
    texto: "Tive um ótimo atendimento por parte da Laís que me instruiu durante todo o processo. Eu estava perdida sobre a documentação e os passos necessários e ela me esclareceu e me ajudou a resolver tudo. Recomendo extremamente o trabalho dela e sempre indico aos meus amigos que querem ir viver na Alemanha e precisam de ajuda com o visto. Processo extremamente seguro e ela sempre respondeu a todas minhas dúvidas. Valor muito acessível. Laís é 10/10!"
  },
  {
    fonte: "google",
    nome: "Maria Laura Carvalho",
    iniciais: "M",
    cor: "#5b3fb5",
    foto: "",
    estrelas: 5,
    data: "",
    texto: "A Laís foi uma peça fundamental na minha jornada. Eu tinha muitas dúvidas sobre o processo do visto e sobre dar esse passo na minha vida, mas ela me orientou com tanta clareza e empatia que tudo fez sentido. Com seu conhecimento ela me guiou em cada etapa e me mostrou que é possível realizar meus sonhos de forma consciente e segura. Mais do que uma assessoria, foi uma experiência inspiradora que me deu coragem para viver algo novo com confiança. Sou muito grata!"
  },
  {
    fonte: "google",
    nome: "Ana Gabriela",
    iniciais: "A",
    cor: "#c0563a",
    foto: "",
    estrelas: 5,
    data: "",
    texto: "Adorei todo o contato com a Laís. Me senti segura do início ao fim. Ela facilita tudo, organiza cada etapa e explica de um jeito que não deixa nenhuma dúvida. Amei também receber todos os materiais extras que ela disponibiliza 🫶"
  },
  {
    fonte: "whatsapp",
    nome: "Visto de estudante",
    iniciais: "",
    texto: "Eu e a Amabile\nGostaríamos de expressar nossa mais profunda gratidão pela sua assessoria impecável e dedicação em todo o processo do nosso visto de estudante para a Alemanha.\n\nSua ajuda através da Go Alemanha foi verdadeiramente essencial e fez toda a diferença.\n\nDesde o primeiro contato, sua clareza, organização e prontidão para esclarecer todas as nossas dúvidas nos deram muita segurança.\n\nGraças à sua orientação detalhada, chegamos ao consulado completamente preparadas, com todos os documentos necessários em mãos, evitando qualquer tipo de contratempo ou confusão.\n\nSua assistência não só tornou o processo mais tranquilo, mas também nos deixou mais confiantes em cada etapa.\n\nSomos muito gratas por todo o seu suporte, que nos aproximou ainda mais do nosso sonho de estudar na Alemanha.\n\nMais uma vez, muito obrigada por tudo!"
  },
  {
    fonte: "google",
    nome: "Marina Bianchini",
    iniciais: "M",
    cor: "#2f7d6d",
    foto: "",
    estrelas: 5,
    data: "",
    texto: "A Laís me deu todo suporte necessário, me ajudou, tirou minhas dúvidas. Recomendo"
  },
  {
    fonte: "whatsapp",
    nome: "Visto alemão aprovado",
    iniciais: "",
    texto: "A assessoria que tive da Laís Puíz foi muito importante em todo o processo de obtenção do meu visto alemão! Sempre atenciosa e disponível, me orientou desde o início de forma clara e bastante positiva! Recomendo demais! 🇩🇪\n\nEstou embarcando agora! Amanhã pouso em Frankfurt e pego o voo para Hannover."
  }
  /* TODO: a cliente vai enviar mais avaliações do Google — adicionar aqui. */
];
