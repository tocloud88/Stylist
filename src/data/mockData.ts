export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'Foundation' | 'Lip' | 'Eye' | 'Blusher' | 'Other';
  tier: 'Premium' | 'Value';
  imageUrl: string;
  isEssential: boolean;
}

export interface MakeupLook {
  id: string;
  title: string;
  description: string;
  mood: string;
  products: string[]; // Product IDs
}

export const PRODUCTS: Product[] = [
  // Foundations
  { id: 'f1', name: 'Double Wear Foundation', brand: 'Estée Lauder', price: 75000, category: 'Foundation', tier: 'Premium', imageUrl: '', isEssential: true },
  { id: 'f2', name: 'Ink Lasting Foundation', brand: 'The Face Shop', price: 18000, category: 'Foundation', tier: 'Value', imageUrl: '', isEssential: true },
  { id: 'f3', name: 'Pro Tailor Be Velvet', brand: 'Espoir', price: 38000, category: 'Foundation', tier: 'Premium', imageUrl: '', isEssential: true },
  
  // Lips
  { id: 'l1', name: 'Rouge Velvet Tint', brand: 'Bourjois', price: 25000, category: 'Lip', tier: 'Premium', imageUrl: '', isEssential: true },
  { id: 'l2', name: 'Juicy Lasting Tint', brand: 'Rom&nd', price: 9900, category: 'Lip', tier: 'Value', imageUrl: '', isEssential: true },
  { id: 'l3', name: 'Glowy Tint Stick', brand: 'Laneige', price: 28000, category: 'Lip', tier: 'Premium', imageUrl: '', isEssential: true },
  
  // Eyes
  { id: 'e1', name: 'Better Than Palette', brand: 'Rom&nd', price: 30000, category: 'Eye', tier: 'Premium', imageUrl: '', isEssential: false },
  { id: 'e2', name: 'Mood Film Palette', brand: 'Peripera', price: 15000, category: 'Eye', tier: 'Value', imageUrl: '', isEssential: false },
  { id: 'e3', name: 'Pro Eye Palette', brand: 'CLIO', price: 32000, category: 'Eye', tier: 'Premium', imageUrl: '', isEssential: false },

  // Blusher
  { id: 'b1', name: 'Cheek Pop', brand: 'Clinique', price: 32000, category: 'Blusher', tier: 'Premium', imageUrl: '', isEssential: false },
  { id: 'b2', name: 'Milk Tea Blusher', brand: 'A\'pieu', price: 6000, category: 'Blusher', tier: 'Value', imageUrl: '', isEssential: false },
];

export const LOOKS: MakeupLook[] = [
  {
    id: 'daily',
    title: 'Daily Fresh',
    mood: 'Natural & Radiant',
    description: '깔끔하고 생기 있는 피부 표현과 은은한 코랄 립으로 완성하는 데일리 룩입니다.',
    products: ['f2', 'l2', 'e2']
  },
  {
    id: 'special',
    title: 'Elegant Evening',
    mood: 'Sophisticated & Bold',
    description: '결점 없는 완벽한 피부와 딥한 레드 립으로 화려한 분위기를 연출하는 스페셜 룩입니다.',
    products: ['f1', 'l1', 'e3', 'b1']
  },
  {
    id: 'trendy',
    title: 'Y2K Pop',
    mood: 'Bright & Playful',
    description: '아이시한 컬러의 아이섀도우와 글로시한 립으로 트렌디한 감성을 더한 룩입니다.',
    products: ['f3', 'l3', 'e1', 'b2']
  }
];

export const MOCK_DIAGNOSIS = {
  faceShape: 'Oval',
  skinTone: 'Cool Winter',
  features: '뚜렷한 이목구비, 투명한 피부톤',
  outfitMood: 'Classic Office',
  editorComment: '오늘의 클래식한 오피스 룩에는 차분하면서도 세련된 메이크업이 어울려요. 쿨한 레드 립으로 포인트를 주는 것을 추천합니다!'
};
