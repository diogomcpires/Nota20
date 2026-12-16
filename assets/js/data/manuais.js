/* Nota20 · Manuais escolares de Português (secundário)
   Só nomes e a ordem das unidades do programa (informação factual). Nenhum conteúdo dos manuais.
   Os manuais certificados seguem a sequência das Aprendizagens Essenciais; a ordem dentro de cada ano pode variar ligeiramente. */
window.N20 = window.N20 || { topics: [] };
N20.manuais = [
  { id: "mensagens", nome: "Mensagens", editora: "Texto", anos: ["10.º", "11.º", "12.º"] },
  { id: "letras-em-dia", nome: "Letras em dia", editora: "Porto Editora", anos: ["10.º", "11.º", "12.º"] },
  { id: "marca-a-pagina", nome: "Marca a página", editora: "Porto Editora", anos: ["10.º", "11.º", "12.º"] },
  { id: "sentidos", nome: "Sentidos", editora: "ASA", anos: ["10.º", "11.º", "12.º"] },
  { id: "paginas", nome: "Págin@s", editora: "Areal", anos: ["10.º", "11.º", "12.º"] },
  { id: "entre-palavras", nome: "Entre Palavras", editora: "ASA", anos: ["10.º", "11.º", "12.º"] },
  { id: "lugares", nome: "Lugares em Português", editora: "Raiz", anos: ["10.º"] },
  { id: "outro", nome: "Outro manual", editora: "", anos: ["10.º", "11.º", "12.º"] }
];
/* unidades por ano, pela ordem do programa: título da unidade e tópicos da Nota20 que a cobrem */
N20.unidades = {
  "10.º": [
    { t: "Poesia trovadoresca", ids: ["trovadoresca"] },
    { t: "Fernão Lopes, Crónica de D. João I", ids: ["fernao-lopes"] },
    { t: "Gil Vicente, Farsa de Inês Pereira", ids: ["gil-vicente"] },
    { t: "Camões lírico", ids: ["camoes-lirico"] },
    { t: "Os Lusíadas", ids: ["lusiadas"] }
  ],
  "11.º": [
    { t: "Padre António Vieira, Sermão de Santo António", ids: ["vieira"] },
    { t: "Almeida Garrett", ids: ["frei-luis", "viagens-minha-terra"] },
    { t: "Camilo Castelo Branco, Amor de Perdição", ids: ["amor-perdicao"] },
    { t: "Eça de Queirós", ids: ["os-maias", "ilustre-casa", "cidade-serras"] },
    { t: "Antero de Quental, Sonetos", ids: ["antero"] },
    { t: "Cesário Verde", ids: ["cesario"] }
  ],
  "12.º": [
    { t: "Fernando Pessoa", ids: ["pessoa-ortonimo", "heteronimos", "mensagem"] },
    { t: "Contos do século XX", ids: ["contos"] },
    { t: "Poetas contemporâneos", ids: ["poetas-contemporaneos"] },
    { t: "José Saramago", ids: ["saramago"] }
  ]
};
