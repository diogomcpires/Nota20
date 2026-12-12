/* Nota20 · Parceiros (criadores e explicadores)
   Acrescenta um bloco por parceiro. Só «nome» e «codigo» são obrigatórios.
   O código tem de existir na Stripe (Produtos > Cupões > Códigos promocionais), com o mesmo texto.

   { nome: "Eduardo Serrano",
     descricao: "Dicas de estudo para o 12.º ano",   // uma linha, opcional
     tiktok: "@eduardo",                              // opcional
     instagram: "@eduardo",                           // opcional
     youtube: "https://youtube.com/@eduardo",         // opcional (endereço completo)
     codigo: "EDUARDO",
     foto: "assets/parceiros/eduardo.jpg" }           // opcional (quadrada); sem foto, aparecem as iniciais

   Códigos escondidos (não aparecem na página Parcerias):
   { nome: "Prof.ª Ana Lopes · Escola X", codigo: "TURMA-ANA", oculto: true, tipo: "turma" }   // código de turma de um professor
   { nome: "Nota20", codigo: "CONVITE3", oculto: true, tipo: "promo" }                          // promoções (ex.: email do fim do convite)
*/
window.N20_PARCEIROS = [
  { nome: "Beatriz Ribeiro", tiktok: "@bea..ribeiro", instagram: "@beaatriz.ribeiroo", codigo: "BR20", foto: "assets/parceiros/beatriz-ribeiro.jpg" },
  { nome: "Eduardo Serrano", tiktok: "@_eduardo.serrano_", instagram: "@edu.serrano_", codigo: "EDU20", foto: "assets/parceiros/eduardo-serrano.jpg" },
  { nome: "Sara Silva", tiktok: "@studywith_saraa", instagram: "@studywith_saraa", codigo: "SARA20", foto: "assets/parceiros/sara-silva.jpg" },
  { nome: "Beatriz Fonseca", tiktok: "@beatriz26fonseca", instagram: "@learn.with.bia", codigo: "BIA26F20", foto: "assets/parceiros/beatriz-fonseca.jpg" },
  { nome: "Letícia Parra", tiktok: "@leticiaa.parraa", instagram: "@leticia.parraa", codigo: "PARRA20", foto: "assets/parceiros/leticia-parra.jpg" },
  { nome: "Mary Afonso", descricao: "Vida de estudante", tiktok: "@maryybtww", instagram: "@maryy__btww", codigo: "MARY20", foto: "assets/parceiros/mary-afonso.jpg" },
  { nome: "Gonçalo Araújo", tiktok: "@gongas_0052", instagram: "@gon.m.a_", codigo: "GONGAS20", foto: "assets/parceiros/goncalo-araujo.jpg" },
  { nome: "Simão Alves", tiktok: "@_simaoalves_", instagram: "@__simaoalves__", codigo: "SIMAO20", foto: "assets/parceiros/simao-alves.jpg" },
  { nome: "Alice Fonseca", tiktok: "@alice.fonseca_18", instagram: "@alice.ffonseca2011", codigo: "ALICE20", foto: "assets/parceiros/alice-fonseca.jpg" },
  { nome: "Nonô", tiktok: "@nonoobaraoo", instagram: "@nonoobarao", codigo: "NONO20", foto: "assets/parceiros/nono.jpg" },
  /* ---- códigos escondidos ---- */
  { nome: "Nota20", codigo: "CONVITE3", oculto: true, tipo: "promo" }
];
