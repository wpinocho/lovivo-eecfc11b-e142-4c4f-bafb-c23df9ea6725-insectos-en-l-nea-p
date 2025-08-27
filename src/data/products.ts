import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Escarabajo Rinoceronte',
    scientificName: 'Dynastes hercules',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop',
    description: 'Uno de los escarabajos más fuertes del mundo. Perfecto para principiantes.',
    category: 'beetles',
    inStock: true,
    difficulty: 'beginner'
  },
  {
    id: '2',
    name: 'Mariposa Monarca',
    scientificName: 'Danaus plexippus',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=300&fit=crop',
    description: 'Hermosa mariposa migratoria con colores vibrantes.',
    category: 'butterflies',
    inStock: true,
    difficulty: 'intermediate'
  },
  {
    id: '3',
    name: 'Mantis Religiosa',
    scientificName: 'Mantis religiosa',
    price: 35.50,
    image: 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?w=400&h=300&fit=crop',
    description: 'Depredador fascinante con increíbles habilidades de caza.',
    category: 'mantis',
    inStock: true,
    difficulty: 'advanced'
  },
  {
    id: '4',
    name: 'Grillo Doméstico',
    scientificName: 'Acheta domesticus',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=400&h=300&fit=crop',
    description: 'Ideal para principiantes. Fácil cuidado y sonidos relajantes.',
    category: 'crickets',
    inStock: true,
    difficulty: 'beginner'
  },
  {
    id: '5',
    name: 'Hormiga Cortadora',
    scientificName: 'Atta cephalotes',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=400&h=300&fit=crop',
    description: 'Colonia completa de hormigas cortadoras. Incluye reina.',
    category: 'ants',
    inStock: false,
    difficulty: 'advanced'
  },
  {
    id: '6',
    name: 'Escarabajo Goliat',
    scientificName: 'Goliathus goliatus',
    price: 67.99,
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop',
    description: 'Uno de los insectos más pesados del mundo.',
    category: 'beetles',
    inStock: true,
    difficulty: 'intermediate'
  },
  {
    id: '7',
    name: 'Mariposa Azul Morpho',
    scientificName: 'Morpho peleides',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=300&fit=crop',
    description: 'Espectacular mariposa tropical con alas azul iridiscente.',
    category: 'butterflies',
    inStock: true,
    difficulty: 'advanced'
  },
  {
    id: '8',
    name: 'Mantis Orquídea',
    scientificName: 'Hymenopus coronatus',
    price: 78.50,
    image: 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?w=400&h=300&fit=crop',
    description: 'Mantis exótica que imita perfectamente una flor de orquídea.',
    category: 'mantis',
    inStock: true,
    difficulty: 'advanced'
  }
];