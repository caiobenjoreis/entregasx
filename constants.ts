
import { MenuItem, StoreConfig, CategoryDef } from './types';

export const INITIAL_STORE_CONFIG: StoreConfig = {
  name: "Entregas X",
  slogan: "O melhor delivery da cidade na sua porta.",
  whatsapp: "11999999999",
  instagram: "@entregasx",
  address: "Rua das Flores, 123 - Centro",
  bannerUrl: "https://www.transparenttextures.com/patterns/carbon-fibre.png",
  logoUrl: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png", // 3D Burger Icon
  heroDescription: "Entregas X traz a excelência gastronômica para o conforto da sua casa. Sabor intenso, design único.",
  heroImageUrl: "https://cdn3d.iconscout.com/3d/premium/thumb/burger-5863026-4897345.png", // 3D Render
  deliveryFee: 5.00,
  minOrderForFreeDelivery: 50.00,
  isOpen: true,
  paymentMethods: {
    pix: true,
    card: true,
    cash: true
  },
  // Default Promo Banner
  promoBannerVisible: true,
  promoBannerTitle: "Frete Grátis na primeira compra!",
  promoBannerSubtitle: "Aproveite para experimentar o melhor sabor da cidade.",
  promoBannerCoupon: "BEMVINDO",
  promoBannerButtonText: "Resgatar Agora",

  // Defaults
  minOrderValue: 0,
  schedule: {
    enabled: false,
    days: {
      mon: { open: '18:00', close: '23:00', closed: false },
      tue: { open: '18:00', close: '23:00', closed: false },
      wed: { open: '18:00', close: '23:00', closed: false },
      thu: { open: '18:00', close: '23:00', closed: false },
      fri: { open: '18:00', close: '23:00', closed: false },
      sat: { open: '18:00', close: '23:00', closed: false },
      sun: { open: '18:00', close: '23:00', closed: false },
    }
  },
  seo: {
    title: "",
    description: ""
  },
  analytics: {
    pixelId: "",
    googleAnalyticsId: ""
  }
};

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Pizza X-Tudo',
    description: 'Uma pizza carregada com calabresa, presunto, pimentão, cebola, azeitonas e cobertura extra de queijo na nossa massa especial.',
    price: 45.00,
    originalPrice: 60.00,
    category: 'pizza',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    isPopular: true,
    isAvailable: true,
    flavors: 'Até 2 sabores',
    maxFlavors: 2,
    availableFlavors: ['Calabresa', 'Mussarela', 'Frango com Catupiry', 'Portuguesa', 'Marguerita', 'Quatro Queijos', 'Bacon'],
    tags: ['família', 'popular']
  },
  {
    id: '2',
    name: 'Smash Burger Clássico',
    description: 'Dois hambúrgueres smash de carne bovina, queijo prato, picles, cebola roxa e molho especial no pão brioche.',
    price: 28.50,
    originalPrice: 35.00,
    category: 'burger',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    isPopular: true,
    isAvailable: true,
    tags: ['artesanal', 'carne fresca'],
    options: [
      {
        id: 'ponto-carne',
        name: 'Ponto da Carne',
        min: 1,
        max: 1,
        options: [
          { id: 'bem-passado', name: 'Bem Passado', isAvailable: true },
          { id: 'ao-ponto', name: 'Ao Ponto', isAvailable: true },
          { id: 'mal-passado', name: 'Mal Passado', isAvailable: true }
        ]
      },
      {
        id: 'adicionais',
        name: 'Adicionais',
        min: 0,
        max: 3,
        options: [
          { id: 'bacon', name: 'Bacon Extra', price: 4.00, isAvailable: true },
          { id: 'cheddar', name: 'Cheddar Extra', price: 3.50, isAvailable: true },
          { id: 'ovo', name: 'Ovo', price: 2.00, isAvailable: true }
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Margherita Especial',
    description: 'Mussarela de búfala fresca, folhas de manjericão, molho de tomate rústico e um fio de azeite extra virgem.',
    price: 38.00,
    category: 'pizza',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    maxFlavors: 1,
    isAvailable: true,
    tags: ['vegetariano'],
    availableFlavors: ['Tradicional', 'Com Borda Recheada']
  },
  {
    id: '4',
    name: 'Coca Zero',
    description: 'Refrigerante de cola sem açúcar servido bem gelado.',
    price: 6.00,
    category: 'drink',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    isAvailable: true,
    tags: ['zero açúcar', 'gelada']
  },
  {
    id: '5',
    name: 'Duplo Bacon BBQ',
    description: 'Hambúrguer suculento coberto com bacon crocante, anéis de cebola, queijo cheddar e molho barbecue defumado.',
    price: 32.00,
    category: 'burger',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    isAvailable: true,
    tags: ['novo', 'picante']
  }
];

export const CATEGORIES: CategoryDef[] = [
  { id: 'all', label: 'Todos', icon: '🍽️' },
  { id: 'pizza', label: 'Pizzas', icon: '🍕' },
  { id: 'burger', label: 'Hambúrgueres', icon: '🍔' },
  { id: 'drink', label: 'Bebidas', icon: '🥤' },
  { id: 'dessert', label: 'Sobremesas', icon: '🍰' },
];
