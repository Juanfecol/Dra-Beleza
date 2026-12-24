
export const FORM_CONFIG = {
  email: "co.felipecifuentes@gmail.com", 
  subject: "Novo Contacto - Landing Page Dra. Beleza"
};

export const SITE_URL = "https://www.drabeleza.pt";

export const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbwATXLCZYw3lln-wAU1CJC1kFetU37o6c-10eBFk_TN2DIhEgXc-2Sro-3fuSRacQv2/exec";

export const STRIPE_EBOOK_URL = "https://buy.stripe.com/00waEX7TP1PTgD0dP2ebu06";

export const CONTACT_INFO = {
  address: "Rua Branquinho da Fonseca, 6C - Loja C, 2700-126 Amadora, Portugal",
  phone: "+351 910 166 268",
  whatsapp: "+351 910 166 268",
  whatsappLink: "https://wa.me/351910166268",
  instagram: "@DraBeleza.pt"
};

export const LEGAL_INFO = {
  ers: "E123456",
  nif: "510000000",
  ral: {
    pt: "Em caso de litígio o consumidor pode recorrer a uma Entidade de Resolução Alternativa de Litígios de Consumo: Centro de Arbitragem de Conflitos de Consumo de Lisboa (www.centroarbitragemlisboa.pt).",
    en: "In case of dispute, the consumer may resort to an Alternative Consumer Dispute Resolution Entity: Lisbon Consumer Conflict Arbitration Center (www.centroarbitragemlisboa.pt)."
  }
};

export const NAVIGATION_LINKS = [
  { id: 'home', href: '/' },
  { id: 'about', href: '/sobre' },
  { id: 'stories', href: '/historias' },
  { id: 'services', href: '/tratamentos' },
  { id: 'shop', href: '/loja' },
  { id: 'contact', href: '/contactos' },
];

export const getOptimizedUrl = (url: string, width: number = 800) => {
  if (!url) return '';
  if (url.includes('drive.google.com')) {
    return url;
  }
  if (url.includes('images.unsplash.com')) {
    return `${url}&w=${width}&auto=format&fit=crop&q=80`;
  }
  return url;
};

export const ASSETS = {
  logo: '/media/ativo-58.png',
  hero: '/media/hero-dra-beleza.jpg', 
  heroVideo: '',
  
  about: {
    desk: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop',
    portrait: '/media/retrato-dra-beleza.jpg'
  },
  
  testimonials: [
    '/media/testemunho-1.mp4',
    '/media/testemunho-2.mp4',
    '/media/testemunho-3.mp4',
    '/media/testemunho-4.mp4',
    '/media/testemunho-5.mp4',
    '/media/testemunho-6.mp4'
  ],
  
  events: {
    bg: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000&auto=format&fit=crop',
    lisboa: [
      '/media/evento-lisboa-1.png'
    ],
    madeira: [
      '/media/evento-madeira-1.jpg',
      '/media/evento-madeira-2.jpg',
      '/media/evento-madeira-3.jpg',
      '/media/evento-madeira-4.jpg',
      '/media/evento-madeira-5.jpg',
      '/media/evento-madeira-6.jpg'
    ]
  },
  
  ebook: '/media/ebook-beleza-regenerativa.jpg',
  
  contact: '/media/contacto-dra-beleza.jpg',
  
  retinol: 'https://images.unsplash.com/photo-1556228552-523cd13b0302?q=80&w=1000&auto=format&fit=crop',

  products: '/media/produtos-dra-beleza.jpg'
};
