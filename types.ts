
export type Category = string;

export interface CategoryDef {
  id: string;
  label: string;
  icon: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  isPopular?: boolean;
  isAvailable?: boolean; // New field for Stock Control

  // Advanced Customization
  flavors?: string; // Legacy string description (optional display)
  maxFlavors?: number; // Maximum number of flavors user can select
  availableFlavors?: string[]; // List of specific flavors available for this item

  // New Advanced Fields (Menu Upgrade)
  originalPrice?: number; // Preço "De" (para promoções)
  tags?: string[]; // ['vegetariano', 'picante', 'novo']
  options?: MenuOptionGroup[];
}

export interface MenuOptionGroup {
  id: string;
  name: string; // "Escolha o Molho", "Adicionais"
  min: number; // 0 = Opcional, 1 = Obrigatório
  max: number; // 1 = Escolha única, 5 = Múltipla
  options: MenuOption[];
}

export interface MenuOption {
  id: string;
  name: string;
  price?: number; // Custo adicional
  isAvailable?: boolean;
}

export interface CartItem extends MenuItem {
  cartId: string; // Unique ID for cart entry (to distinguish same item with different flavors)
  quantity: number;

  // Selected Customization
  selectedFlavors?: string[];
  selectedOptions?: { [groupId: string]: string[] }; // groupId -> array of optionIds
  observation?: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  customerPhone?: string; // Added for WhatsApp integration
  items: CartItem[];
  total: number;
  status: OrderStatus;
  timestamp: number;
  tableNumber?: string; // Used as address for delivery

  // Functional settings
  paymentMethod?: 'pix' | 'card' | 'cash';
  deliveryFee?: number;
  subtotal?: number;
}

export interface AIRecipeResponse {
  description: string;
  suggestedPrice: number;
  tags: string[];
}

export interface StoreConfig {
  name: string;
  slogan: string;
  whatsapp: string;
  instagram?: string;
  address: string;
  primaryColor?: string;
  bannerUrl?: string;
  logoUrl?: string;
  deliveryFee?: number;
  minOrderForFreeDelivery?: number;
  minOrderValue?: number; // Minimum order value
  isOpen?: boolean;

  schedule?: {
    enabled: boolean;
    days: {
      [key: string]: { // mon, tue, wed, etc.
        open: string; // "18:00"
        close: string; // "23:00"
        closed: boolean; // if true, closed all day
      };
    };
  };

  paymentMethods?: {
    pix: boolean;
    card: boolean;
    cash: boolean;
  };
  // Visual fields
  heroDescription?: string;
  heroImageUrl?: string;

  // Promo Banner Config
  promoBannerVisible?: boolean;
  promoBannerTitle?: string;
  promoBannerSubtitle?: string;
  promoBannerCoupon?: string;
  promoBannerButtonText?: string;

  // SEO & Analytics
  seo?: {
    title: string;
    description: string;
  };
  analytics?: {
    pixelId?: string;
    googleAnalyticsId?: string;
  };
}

export interface BusinessInsight {
  title: string;
  advice: string;
  type: 'marketing' | 'menu' | 'pricing';
  priority: 'high' | 'medium' | 'low';
  impactScore?: number; // 0 to 100
}
