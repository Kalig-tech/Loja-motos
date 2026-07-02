import { Motorcycle } from './types';

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: 'black-phantom',
    name: 'Bobber Custom 1200cc',
    category: '01. Black Phantom',
    style: 'Bobber',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwWc7jLhtV60MlEO9YSWbez3x_1ZHWPTOQi1Ed5Gey0zt3GIoIHYww8GrISn6mvo0hc9RfoYTAWaxnF7I1PJEcOy3f0XK5feqiDljoTItDs5CfDccDu0Enazc99BcPmWffoQ2bV7vywinrq0J8MO8sKdinn-5Woql2VOIPjPCc0OcnAtJWGg7Z7Ml28G2WPh2p8ItTwTSFEStA5abWknbSu5Cb4SLQm5yJDsSvUIF6a-KrfKdz-1qfog',
    description: 'Uma bobber de perfil baixo, minimalista e agressiva. Quadro preto fosco, rodas de liga exclusivas e assento em couro caramelo costurado à mão sobre molas helicoidais. Projetada para quem busca o máximo de torque e presença mecânica pura nas ruas.',
    price: 89000,
    specifications: {
      torque: '110 Nm a 3.500 rpm',
      chassis: 'Tubular de Aço de Alta Resistência',
      engine: 'V-Twin 1200cc Arrefecido a Líquido',
      power: '98 cv',
      topSpeed: '185 km/h',
      weight: '215 kg'
    },
    highlights: [
      'Assento Solo Flutuante em Couro Tan Premium',
      'Pintura Preto Fosco Profundo "Asphalt Noir"',
      'Sistema de Escape Curto Duplo de Fluxo Direto',
      'Guidão Bobber "Ape Hanger" de perfil moderado',
      'Rodas raiadas exclusivas com aros cromados'
    ]
  },
  {
    id: 'raw-steel',
    name: 'Cafe Racer Mk.III',
    category: '02. Raw Steel',
    style: 'Cafe Racer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDljKM9sFFa7SHtFn6nWc8UTHQPLMnvTmZGZiyW6W1g503DZHaJMvRSfc-ETWFmw_JVIbWXJDUEY5LFqGwKtjiQ54czVZdF4xrsHX7uT0cV0pFISnJrB-eilfvjd0q-yXwjuZSKGyI5Pt6snglqg6Vd70ADp4GkYrmvnreCWcbo0I1nLeEHhxdilK6Glvhq4M4PFdb6OnfIHlFqLtcCMXfun-U7VgiXVQlm3N3dxRWqQNSps-ocdFToTA',
    description: 'A expressão máxima do estilo Cafe Racer britânico com engenharia moderna. Carroceria em aço escovado selado com verniz fosco, detalhes em cobre usinados em CNC e um farol LED redondo de alta performance. Agilidade extrema e uma postura de pilotagem esportiva clássica.',
    price: 94000,
    specifications: {
      torque: '95 Nm a 4.200 rpm',
      chassis: 'Berço Duplo em Alumínio Aeroespacial',
      engine: 'Bicilíndrico Paralelo 900cc de Alto Giro',
      power: '104 cv',
      topSpeed: '210 km/h',
      weight: '188 kg'
    },
    highlights: [
      'Tanque em Aço Escovado Manual com Detalhes em Cobre',
      'Farol Frontal LED Autoral Retro-Futurista',
      'Semiguidões "Clip-on" Rebaixados Ergonômicos',
      'Ponteira de Escape Megaphone em Fibra de Carbono',
      'Suspensão Dianteira Invertida Ajustável de Alta Performance'
    ]
  },
  {
    id: 'midnight-cruiser',
    name: 'V-Twin Special Edition',
    category: '03. Midnight Cruiser',
    style: 'Cruiser',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxnpFlPxC7pXRZOB6M80Dsc6dEO9O8biBFauTAC9tXD1mZ9cxxGElC3ebLnwYrwDtnnK50skF9Q8YvHZ2lVRkcbu3pk49uXOqaxE-CLAQuC51qyNQUHVZv8mLIvtl5IVxtCt-E5oCDeBpDAKRm1s7QJG3Fe0wU6GE9VRVwWTCaBSrHHHfreEAvK769ZHYXbfe8AnRDDMrNdXP6kO5qdUPTRQIQJx01wmfthPd2ZqMh1UxBoFGnuGFb6g',
    description: 'Uma cruiser imponente construída para devorar quilômetros com estilo inigualável. Posição de pilotagem estendida ultra confortável, motor V-Twin massivo com ronco gutural e traseira rebaixada com pneu largo de 240mm que garante tração e presença incomparáveis no asfalto.',
    price: 118000,
    specifications: {
      torque: '145 Nm a 2.800 rpm',
      chassis: 'Monobloco Reforçado com Seções de Cromo-Molibdênio',
      engine: 'Big Block V-Twin 1800cc de Refrigeração Mista',
      power: '115 cv',
      topSpeed: '195 km/h',
      weight: '280 kg'
    },
    highlights: [
      'Visual Traseiro "Slammed" com Pneu Ultra Largo de 240mm',
      'Sistema de Ignição Eletrônica Keyless Autoral',
      'Painel de Instrumentos Digital Oculto no Tanque',
      'Escapes Longos Cromados "Slash-Cut" Customizados',
      'Pedaleiras Avançadas Usinadas em Alumínio de Aviação'
    ]
  }
];

export const BUILD_OPTIONS = {
  colors: [
    { name: 'Matte Asphalt', hex: '#141313', price: 0, description: 'Preto fosco clássico das ruas' },
    { name: 'Brushed Chrome', hex: '#A8A9AD', price: 3500, description: 'Aço cru escovado de luxo' },
    { name: 'Ignition Orange', hex: '#D35400', price: 4200, description: 'Laranja de alta visibilidade e destaque' },
    { name: 'Carbon Stealth', hex: '#242526', price: 6800, description: 'Fibra de carbono real entrelaçada' },
  ],
  exhausts: [
    { name: 'Original Velocity Custom', price: 0, specChange: '+0 cv / Som original encorpado' },
    { name: 'Shorty Matte Black pipes', price: 2800, specChange: '+4 cv / Ronco extremamente agressivo' },
    { name: 'Dual Slash-Cut Chrome', price: 3900, specChange: '+5 cv / Estilo clássico espelhado' },
    { name: 'Carbon Fiber Megaphone', price: 5500, specChange: '+8 cv / Máxima performance e peso reduzido' },
  ],
  seats: [
    { name: 'Solo Bobber Leather (Caramelo)', price: 0, material: 'Couro Tan legítimo com costura diamante' },
    { name: 'Classic Black Alcantara', price: 1800, material: 'Alcantara premium antiderrapante' },
    { name: 'Cafe Sport Racer (Bipartido)', price: 2200, material: 'Couro Napa e detalhe traseiro aerodinâmico' },
    { name: 'Touring Ultra-Plush Double', price: 3500, material: 'Couro Comfort acolchoado para duas pessoas' },
  ],
  handlebars: [
    { name: 'Drag Bar Low-Profile', price: 0, description: 'Postura reta e esportiva' },
    { name: 'Tracker Wide-Bar', price: 1200, description: 'Maior controle e alavanca nas curvas' },
    { name: 'Classic Clip-ons', price: 1800, description: 'Semiguidões cafe racer autênticos' },
    { name: 'Medium Ape Hanger', price: 2400, description: 'Estilo clássico americano descontraído' },
  ],
};

export const TESTIMONIALS = [
  {
    quote: 'A Velocity não vende apenas motos, eles vendem uma extensão da minha alma. Minha Bobber é a peça central da minha coleção.',
    author: 'MARCUS V.',
    city: 'SÃO PAULO, SP'
  },
  {
    quote: 'O nível de detalhamento mecânico é insano. Cada parafuso foi pensado. Uma experiência de compra verdadeiramente premium.',
    author: 'ANDRÉ L.',
    city: 'CURITIBA, PR'
  },
  {
    quote: 'Pilotar minha Cafe Racer da Velocity é como estar em uma galeria de arte a 120km/h. Inigualável.',
    author: 'JULIANA M.',
    city: 'RIO DE JANEIRO, RJ'
  }
];
