/**
 * DADOS PADRÃO DO SITE
 * --------------------------------------------------------------------------
 * Usados quando a planilha do Google não está configurada ou não responde.
 * O formato é o mesmo que a planilha envia (mesmos nomes de campos), então
 * qualquer item daqui pode ser copiado para a planilha e vice-versa.
 *
 * Atenção: os preços dos produtos são EXEMPLOS.
 */
window.RECOPA_PADRAO = {
  /* Códigos usados no HTML: data-wa="loja1|loja2|hospital", data-mail="petshop|hospital" */
  contatos: {
    /* Um único WhatsApp para todas as unidades (informado pela Recopa): +55 69 9327-2099 */
    whatsapp_loja1: "6993272099",
    whatsapp_loja2: "6993272099",
    whatsapp_hospital: "6993272099",
    email_petshop: "recopapet@hotmail.com",
    email_hospital: "hospitalrecopa@gmail.com",
    instagram: "https://www.instagram.com/recopapetshop/",
    facebook: "https://www.facebook.com/recopapetshop",
  },

  /* Carrossel da página inicial (1600 x 400 px) */
  banners: [
    { img: "img/banners/01-marca.webp", img_escuro: "img/banners/01-marca-escuro.webp",
      img_celular: "img/banners/01-marca-celular.webp", img_escuro_celular: "img/banners/01-marca-escuro-celular.webp", cor: "#ffc622", cor_escuro: "#2a2210", link: "", alt: "Recopa – Pet shop, banho e tosa e hospital veterinário 24 horas" },
    { img: "img/banners/02-banho-ilimitado.webp", img_escuro: "img/banners/02-banho-ilimitado-escuro.webp",
      img_celular: "img/banners/02-banho-ilimitado-celular.webp", img_escuro_celular: "img/banners/02-banho-ilimitado-escuro-celular.webp", cor: "#2b2416", cor_escuro: "#2a2210", link: "petshop/#banho", alt: "Banho ilimitado – planos a partir de R$ 139,90" },
    { img: "img/banners/03-hospital-24h.webp", img_escuro: "img/banners/03-hospital-24h-escuro.webp",
      img_celular: "img/banners/03-hospital-24h-celular.webp", img_escuro_celular: "img/banners/03-hospital-24h-escuro-celular.webp", cor: "#ffc622", cor_escuro: "#2a2210", link: "hospital/", alt: "Hospital veterinário 24 horas – plantão todos os dias" },
    { img: "img/banners/04-transporte-pet.webp", img_escuro: "img/banners/04-transporte-pet-escuro.webp",
      img_celular: "img/banners/04-transporte-pet-celular.webp", img_escuro_celular: "img/banners/04-transporte-pet-escuro-celular.webp", cor: "#ffd447", cor_escuro: "#2a2210", link: "#transporte", alt: "Transporte pet em carro elétrico e climatizado" },
  ],

  /*
   * Planos de banho (tabela de assinaturas da Recopa no OnePet, dez/2026).
   * nome = aba do site (Banho ilimitado / Banho semanal / Banho quinzenal).
   * pelagem = "curto" ou "longo" (vazio no ilimitado e nas raças).
   * valor vazio = aparece "Consulte".
   */
  planos: [
    { nome: "Banho ilimitado", porte: "Até 2 kg", pelagem: "", valor: "139,90", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho ilimitado", porte: "2,1 a 10 kg", pelagem: "", valor: "189,90", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho ilimitado", porte: "10,1 a 20 kg", pelagem: "", valor: "239,90", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho ilimitado", porte: "20,1 a 40 kg", pelagem: "", valor: "289,90", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho ilimitado", porte: "Acima de 40 kg", pelagem: "", valor: "390,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Até 2 kg", pelagem: "curto", valor: "160,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Até 2 kg", pelagem: "longo", valor: "", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "2,1 a 10 kg", pelagem: "curto", valor: "180,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "2,1 a 10 kg", pelagem: "longo", valor: "190,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "10,1 a 20 kg", pelagem: "curto", valor: "250,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "10,1 a 20 kg", pelagem: "longo", valor: "275,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "20,1 a 40 kg", pelagem: "longo", valor: "320,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Acima de 40 kg", pelagem: "longo", valor: "380,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Acima de 20 kg", pelagem: "curto", valor: "", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Até 2 kg", pelagem: "curto", valor: "84,86", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Até 2 kg", pelagem: "longo", valor: "95,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "2,1 a 10 kg", pelagem: "curto", valor: "100,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "2,1 a 10 kg", pelagem: "longo", valor: "120,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "10,1 a 20 kg", pelagem: "curto", valor: "170,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "10,1 a 20 kg", pelagem: "longo", valor: "205,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "20,1 a 40 kg", pelagem: "longo", valor: "215,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Acima de 40 kg", pelagem: "longo", valor: "240,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Acima de 20 kg", pelagem: "curto", valor: "195,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Chow Chow / Golden", pelagem: "", valor: "440,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho semanal", porte: "Husky / Rottweiler / Pastor", pelagem: "", valor: "390,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Chow Chow / Golden", pelagem: "", valor: "290,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
    { nome: "Banho quinzenal", porte: "Husky / Rottweiler / Pastor", pelagem: "", valor: "260,00", periodo: "mês", observacao: "Tosas e transporte não inclusos" },
  ],


  /* Equipe veterinária */
  equipe: [
    { nome: "Viviane Vian", cargo: "Médica-veterinária · Clínica geral e internação", crmv: "CRMV-RO [nº]", especialidades: "Clínica geral, Internação, Plantão 24h", foto: "img/equipe/viviane-vian.webp" },
    { nome: "Júlio César", cargo: "Médico-veterinário · Cirurgia e anestesia", crmv: "CRMV-RO [nº]", especialidades: "Cirurgia, Anestesia, Emergência", foto: "img/equipe/julio-cesar.webp" },
  ],

  /*
   * Produtos da loja.
   * icone: bag, can, bone, bottle, pad, sack, brush, collar, bed, bowl, ball, tower
   * (usado quando não há foto).
   */
  produtos: [
    { categoria: "Alimentação", subcategoria: "Ração para cães", nome: "Ração premium cães adultos 15 kg", preco: "219,90", destaque: "Mais vendido", icone: "bag" },
    { categoria: "Alimentação", subcategoria: "Ração para cães", nome: "Ração filhotes raças pequenas 3 kg", preco: "74,90", icone: "bag" },
    { categoria: "Alimentação", subcategoria: "Ração para cães", nome: "Ração cães sênior 10 kg", preco: "169,90", icone: "bag" },
    { categoria: "Alimentação", subcategoria: "Ração para gatos", nome: "Ração gatos castrados 3 kg", preco: "89,90", icone: "bag" },
    { categoria: "Alimentação", subcategoria: "Ração para gatos", nome: "Ração gatos filhotes 1 kg", preco: "39,90", icone: "bag" },
    { categoria: "Alimentação", subcategoria: "Petiscos", nome: "Bifinho natural de frango 250 g", preco: "22,90", icone: "bone" },
    { categoria: "Alimentação", subcategoria: "Petiscos", nome: "Osso de couro para cães", preco: "14,90", icone: "bone" },
    { categoria: "Alimentação", subcategoria: "Sachês e úmidos", nome: "Sachê gatos sabor salmão (caixa c/ 12)", preco: "38,90", icone: "can" },
    { categoria: "Alimentação", subcategoria: "Sachês e úmidos", nome: "Patê cães adultos 280 g", preco: "9,90", icone: "can" },
    { categoria: "Higiene", subcategoria: "Shampoo e condicionador", nome: "Shampoo neutro 500 ml", preco: "29,90", icone: "bottle" },
    { categoria: "Higiene", subcategoria: "Shampoo e condicionador", nome: "Condicionador pelos longos 500 ml", preco: "32,90", icone: "bottle" },
    { categoria: "Higiene", subcategoria: "Tapetes higiênicos", nome: "Tapete higiênico 60x60 (30 un.)", preco: "54,90", destaque: "Oferta", icone: "pad" },
    { categoria: "Higiene", subcategoria: "Areia para gatos", nome: "Areia sanitária grãos finos 4 kg", preco: "24,90", icone: "sack" },
    { categoria: "Higiene", subcategoria: "Areia para gatos", nome: "Areia de sílica 1,6 kg", preco: "34,90", icone: "sack" },
    { categoria: "Higiene", subcategoria: "Higiene bucal", nome: "Kit escova + creme dental pet", preco: "27,90", icone: "brush" },
    { categoria: "Acessórios", subcategoria: "Coleiras e guias", nome: "Coleira peitoral ajustável M", preco: "49,90", icone: "collar" },
    { categoria: "Acessórios", subcategoria: "Coleiras e guias", nome: "Guia de nylon 1,2 m", preco: "29,90", icone: "collar" },
    { categoria: "Acessórios", subcategoria: "Camas e caminhas", nome: "Caminha redonda antiestresse M", preco: "129,90", icone: "bed" },
    { categoria: "Acessórios", subcategoria: "Comedouros e bebedouros", nome: "Comedouro inox 500 ml", preco: "24,90", icone: "bowl" },
    { categoria: "Acessórios", subcategoria: "Comedouros e bebedouros", nome: "Bebedouro fonte para gatos", preco: "119,90", icone: "bowl" },
    { categoria: "Acessórios", subcategoria: "Brinquedos", nome: "Bolinha resistente com som", preco: "19,90", icone: "ball" },
    { categoria: "Acessórios", subcategoria: "Brinquedos", nome: "Arranhador torre para gatos", preco: "139,90", icone: "tower" },
  ],
};
