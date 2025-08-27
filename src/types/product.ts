export interface Product {
  id: string;
  name: string;
  scientificName: string;
  price: number;
  image: string;
  description: string;
  category: 'beetles' | 'butterflies' | 'mantis' | 'crickets' | 'ants';
  inStock: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface CartItem extends Product {
  quantity: number;
}