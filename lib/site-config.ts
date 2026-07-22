export const siteConfig = {
  name: "Aether Studios",
  tagline: "Produção audiovisual cinematográfica",
  description:
    "A Aether Studios cria produções audiovisuais, filmagens aéreas com drone e sites de alta conversão para empresas que querem ser vistas como autoridade em Feira de Santana, Bahia, e região.",
  url: "https://aetherstudios.com.br",
  locale: "pt-BR",
  location: "Feira de Santana, Bahia",
  contacts: [
    {
      name: "Gabriel",
      role: "Comercial",
      phoneDisplay: "(75) 98305-0919",
      whatsapp: "https://wa.me/557598305919",
    },
    {
      name: "Luiz",
      role: "Projetos",
      phoneDisplay: "(75) 92364-4865",
      whatsapp: "https://wa.me/557592364865",
    },
  ],
  primaryWhatsapp: "https://wa.me/557598305919",
} as const;

export type Contact = (typeof siteConfig.contacts)[number];
