/* ============================================================
   Nota20 · configuração
   Muda aqui o nome, os preços e as ligações sem mexer no resto.
   ============================================================ */
window.N20_CONFIG = {
  MARCA: "Nota20",
  DISCIPLINA: "Português",
  PROVA: "639",

  /* true = tudo desbloqueado e aparece a faixa "versão de demonstração".
     Põe false quando ligares os pagamentos. */
  MODO_DEMO: false,

  /* Preços (pagamento único). Se anunciares um preço de lançamento,
     sobe mesmo o preço na data indicada. */
  PRECO: "19,99 €",
  PRECO_DEPOIS: "24,99 €",
  PROMO_ATE: "31 de dezembro de 2026",
  /* Fim do preço de lançamento (contagem decrescente). Vazio = sem contagem.
     Quando passar, a faixa desaparece: atualiza PRECO para o preço normal. */
  PROMO_FIM: "2026-12-31T23:59:59",
  ACESSO_ATE: "ao fim da 2.ª fase dos exames de 2027",

  /* Dia do exame (1.ª fase). Oficial desde 15 de dezembro de 2026: Despacho n.º 15113-A/2026
     (2.ª fase a 20 de julho; inscrições de 5 a 18 de março). */
  EXAME_DATA: "2027-06-16T09:30:00",
  EXAME_DATA_OFICIAL: true,

  /* Quem fez a app. Aparece na página inicial, para pais, preços e perguntas.
     Tem de ser verdade e tens de o conseguir provar se te pedirem. "" = não mostrar. */
  CRIADOR: "Feita por um aluno do Técnico que teve 19,5 no exame de Português",

  /* Garantia de reembolso (dias). Se a anuncias, cumpre-a sempre. 0 = não mostrar. */
  GARANTIA_DIAS: 14,

  /* Link de pagamento (ex.: Stripe Payment Link). Vazio = botão mostra "brevemente". */
  /* Pack IA: +100 perguntas e +20 correções por unidade (quantidade ajustável no Stripe) */
  PACK_LINK: "https://buy.stripe.com/bJecN41Bo7WcfTT8HO4c804",
  PACK_PRECO: "4,99 €",
  PAYMENT_LINK: "https://buy.stripe.com/dRmbJ06VIdgw2334ry4c800",
  /* link a 24,99 €: entra sozinho quando acabar o PROMO_FIM (ver o fim deste ficheiro) */
  PAYMENT_LINK_DEPOIS: "https://buy.stripe.com/dRmcN4fse0tK377e284c80b",
  /* Nota20+: o preço e o link de janeiro mudam sozinhos para os de fevereiro (ver o fim deste ficheiro) */
  PLUS_LINK: "https://buy.stripe.com/7sYcN4fse1xO2330bi4c80c",
  PLUS_PRECO: "39,99 €",
  /* quem já tem o Completo só paga a diferença (o servidor recusa quem não o tiver) */
  PLUS_SUBIR_LINK: "https://buy.stripe.com/bJe9AS5RE3FW5ff8HO4c80e",
  PLUS_SUBIR: "20 €",
  PLUS_FIM: "2027-01-31T23:59:59",
  PLUS_DEPOIS: "49,99 €",
  PLUS_LINK_DEPOIS: "https://buy.stripe.com/7sYdR84NA7Wc6jj9LS4c80d",
  /* plano mensal (subscrição na Stripe). Vazio = não aparece. */
  PAYMENT_LINK_MES: "https://buy.stripe.com/dRmeVca7U5O40YZ5vC4c80a",
  PRECO_MES: "6,99 €",
  /* Mensalidades por partes. Cada parte só aparece quando tiver o link de pagamento do Stripe.
     O preço tem de ser igual ao do Stripe e diferente entre partes (é por ele que se sabe o que foi comprado). */
  MODULOS: [
    { id: "literatura", nome: "Literatura", desc: "Os 20 temas de Educação Literária (Grupo I), com resumos e exercícios", preco: "3,99 €", link: "https://buy.stripe.com/9B600idk6gsI8rre284c809" },
    { id: "gramatica", nome: "Gramática", desc: "Os 9 temas de gramática (Grupo II), com exercícios", preco: "2,99 €", link: "https://buy.stripe.com/cNi00ibbY2BS8rr3nu4c808" },
    { id: "escrita", nome: "Escrita", desc: "Texto de opinião e apreciação crítica (Grupo III), com correções da IA", preco: "3,49 €", link: "https://buy.stripe.com/5kQaEWgwi2BSazzgag4c807" },
    { id: "exames", nome: "Exames", desc: "Os exames resolvidos, os simulados, a análise das últimas 10 provas e o Exame Previsto 2027", preco: "4,49 €", link: "https://buy.stripe.com/14AaEW93QgsI0YZbU04c806" }
  ],
  /* oferta de saída: código promocional de 10% criado na Stripe. Vazio = desligada. */
  CODIGO_SAIDA: "VOLTA10",

  /* Códigos de acesso (hash SHA-256 em hexadecimal). Ver README para gerar. */
  ACCESS_CODE_HASHES: [],

  /* Explicador e correção com IA fora do Claude: URL do teu proxy
     (ver worker/ai-proxy.js). Vazio = só funciona dentro do Claude. */
  AI_ENDPOINT: "",

  /* Limites do plano grátis (total por aluno, guardado no navegador).
     Ao chegar ao limite aparece o ecrã "desbloqueia o plano Completo". */
  LIMITES_GRATIS: { exercicios: 10, explicador: 3, correcao: 1 },

  /* Recolha de emails (dicas e testadores). URL que recebe um POST em JSON
     {email, origem, tester, at}: por exemplo um formulário do Formspree,
     um webhook do Brevo/Make ou o teu proxy. Vazio = só funciona dentro do Claude
     (guarda na base de dados do artifact); fora dele, a secção não aparece. */
  LEADS_ENDPOINT: "",

  /* Estatísticas anónimas com o GoatCounter (grátis, sem cookies, sem guardar o IP).
     Cria a conta em goatcounter.com e põe aqui o código (ex.: "nota20" para nota20.goatcounter.com).
     Vazio = desligado. Nunca conta dentro do Claude nem no modo de demonstração. */
  GOATCOUNTER: "nota20",

  /* PostHog (servidores na UE): funis, onde as pessoas saem, gravações de sessões.
     Põe aqui a "Project API key" (começa por phc_). Vazio = desligado. */
  POSTHOG_KEY: "phc_ognCUwNywke4t7t6mfPxxCDjMdwZCZCtrAa6DtZioYdL",
  POSTHOG_HOST: "https://eu.i.posthog.com",

  /* Contas (Supabase): entrar com um código enviado por email, progresso guardado e plano pago.
     O URL e a chave publicável podem estar no site; as chaves secretas ficam só no Supabase. */
  SUPABASE_URL: "https://fvbxunpfziahvfmioxcr.supabase.co",
  SUPABASE_KEY: "sb_publishable_aRi7XdYToIkpQIdTUMA_dQ_Ak5f1fZE",
  /* IA no site (explicador e correção) pela função "ia" do Supabase, só para quem tem conta.
     Liga (true) depois de pores a chave ANTHROPIC_API_KEY nos segredos das Edge Functions. */
  IA_CONTA: true,
  IA_FOTO: true, /* foto da resposta (modo «foto» da função ia) */

  /* Entrar com Google. Põe true só depois de criares o cliente OAuth na Google Cloud
     e de ativares o fornecedor Google no Supabase (Authentication > Sign In / Providers). */
  GOOGLE_LOGIN: true,

  /* Comparação de preços na página inicial (secção «Quanto custa preparar o exame»).
     Explicação: preço médio por hora em Portugal (Fixando, 2026). Semanas: de novembro ao exame. */
  EXPLICACAO_HORA: 16,
  EXPLICACAO_SEMANAS: 30,
  APP_IA_MES: 24,
  APP_IA_MESES: 8,
  /* O contador «Já X alunos estudam com a Nota20» só aparece a partir deste número (contas reais). */
  CONTADOR_MIN: 100,

  /* Parcerias (página #parcerias; os parceiros estão em assets/js/data/parceiros.js).
     DESCONTO = o que o código dá ao aluno; COMISSAO = o que o parceiro recebe ("" = não mostrar o valor). */
  PARCEIROS_DESCONTO: "3 €",
  PARCEIROS_COMISSAO: "25%",

  /* Partilhas precisas para o aluno escolher 1 tópico do plano Completo grátis. */
  CONVITES_PARA_TOPICO: 3,

  CONTACTO_EMAIL: "nota20en@gmail.com",
  CONTACTO_INSTAGRAM: "@nota20app",
  CONTACTO_TIKTOK: "@nota20app",

  /* Quem vende: obrigatório por lei antes de começares a vender (aparece em Termos).
     NOME e NIF como estão nas Finanças; MORADA pode ser a do domicílio fiscal. */
  VENDEDOR: { NOME: "", NIF: "", MORADA: "", TELEFONE: "" },
  /* "isento" = regime de isenção do artigo 53.º do CIVA (até 15 000 € por ano);
     "incluido" = o preço já inclui IVA à taxa legal. */
  IVA: "isento",
  /* Métodos de pagamento ativos (só informativo, aparece nos Termos). */
  METODOS_PAGAMENTO: "MB WAY e cartão (Visa, Mastercard, Apple Pay, Google Pay)",
  TERMOS_DATA: "3 de novembro de 2026"
};

/* Fim do preço de lançamento: o preço e o link mudam juntos, sem ser preciso publicar nada. */
(function (c) {
  if (c.PROMO_FIM && c.PRECO_DEPOIS && c.PAYMENT_LINK_DEPOIS && Date.now() >= Date.parse(c.PROMO_FIM)) {
    c.PRECO = c.PRECO_DEPOIS; c.PAYMENT_LINK = c.PAYMENT_LINK_DEPOIS; c.PRECO_DEPOIS = "";
  }
  if (c.PLUS_FIM && c.PLUS_LINK_DEPOIS && Date.now() >= Date.parse(c.PLUS_FIM)) {
    c.PLUS_PRECO = c.PLUS_DEPOIS; c.PLUS_LINK = c.PLUS_LINK_DEPOIS; c.PLUS_DEPOIS = "";
  }
})(window.N20_CONFIG);
