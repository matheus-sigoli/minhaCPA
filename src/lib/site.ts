// Versão vigente da Política de Privacidade e dos Termos. Ao mudar o texto de
// forma relevante, troque a versão: quem aceitou a anterior verá o pedido de novo aceite.
export const PRIVACY_VERSION = "2026-12";
export const PRIVACY_UPDATED_AT = "2 de dezembro de 2026";

// Canal do encarregado (DPO). Defina PRIVACY_CONTACT_EMAIL na Vercel e no .env.local.
export const privacyContact = process.env.PRIVACY_CONTACT_EMAIL || null;

export type ExternalLink = { title: string; href: string; note: string };
export type LinkGroup = { title: string; links: ExternalLink[] };

export const usefulLinks: LinkGroup[] = [
  {
    title: "Certificação ANBIMA",
    links: [
      { title: "Programa Detalhado da CPA (PDF)", href: "https://anbima.com.br/data/files/6A/52/6F/A1/BED73910B07B2739B82BA2A8/Programa-Detalhado-CPA-ANBIMA.pdf", note: "O conteúdo oficial que a prova cobra, vigente desde 2026." },
      { title: "Programas detalhados das certificações", href: "https://www.anbima.com.br/pt_br/especial/pds-certificacoes-distribuicao.htm", note: "CPA, C-Pro R e C-Pro I em uma página." },
      { title: "ANBIMA", href: "https://www.anbima.com.br/", note: "Inscrição na prova, códigos de autorregulação e notícias." },
      { title: "Como Investir (ANBIMA)", href: "https://comoinvestir.anbima.com.br/", note: "Portal educativo com explicações sobre produtos." },
    ],
  },
  {
    title: "Reguladores",
    links: [
      { title: "Banco Central do Brasil", href: "https://www.bcb.gov.br/", note: "Selic, Copom, Pix, regras de contas e crédito." },
      { title: "CVM", href: "https://www.gov.br/cvm/pt-br", note: "Resoluções sobre fundos, ofertas e suitability." },
      { title: "Portal do Investidor (CVM)", href: "https://www.gov.br/investidor/pt-br", note: "Material educativo oficial e alertas de golpes." },
      { title: "Susep", href: "https://www.gov.br/susep/pt-br", note: "Seguros, previdência aberta e capitalização." },
    ],
  },
  {
    title: "Ferramentas do investidor",
    links: [
      { title: "Tesouro Direto", href: "https://www.tesourodireto.com.br/", note: "Preços e taxas dos títulos públicos em tempo real." },
      { title: "Área do Investidor B3", href: "https://www.investidor.b3.com.br/", note: "Consulta dos seus ativos custodiados." },
      { title: "FGC", href: "https://www.fgc.org.br/", note: "Regras e limites da garantia de depósitos." },
      { title: "Registrato (BCB)", href: "https://www.bcb.gov.br/cidadaniafinanceira/registrato", note: "Seus relacionamentos e dívidas no sistema financeiro." },
    ],
  },
  {
    title: "Direitos e proteção de dados",
    links: [
      { title: "LGPD (Lei 13.709/2018)", href: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", note: "Texto integral da Lei Geral de Proteção de Dados." },
      { title: "ANPD", href: "https://www.gov.br/anpd/pt-br", note: "Autoridade Nacional de Proteção de Dados: orientações e reclamações." },
      { title: "consumidor.gov.br", href: "https://www.consumidor.gov.br/", note: "Reclamações contra empresas, inclusive instituições financeiras." },
    ],
  },
];
