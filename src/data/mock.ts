export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  views: string;
  isOffline?: boolean;
};

export type Category = {
  id: string;
  name: string;
  count: number;
  accent: string;
  image: string;
};

export type Contribution = {
  id: string;
  user: string;
  action: string;
  article: string;
  time: string;
  avatar: string;
};

export const categories: Category[] = [
  {
    id: 'histoire',
    name: 'Histoire',
    count: 248,
    accent: '#8B0000',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80',
  },
  {
    id: 'musique',
    name: 'Musique',
    count: 186,
    accent: '#FF6F00',
    image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&q=80',
  },
  {
    id: 'gastronomie',
    name: 'Gastronomie',
    count: 132,
    accent: '#F4C95F',
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&q=80',
  },
  {
    id: 'carnaval',
    name: 'Carnaval',
    count: 97,
    accent: '#40E0D0',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80',
  },
  {
    id: 'litterature',
    name: 'Littérature',
    count: 154,
    accent: '#DEB887',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=80',
  },
  {
    id: 'nature',
    name: 'Nature',
    count: 113,
    accent: '#40E0D0',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
  },
];

export const featuredArticles: Article[] = [
  {
    id: '1',
    title: 'Les rythmes du gwoka : mémoire vivante de la Guadeloupe',
    excerpt: 'Du ka au markeur, plongée dans une tradition musicale reconnue par l’UNESCO.',
    category: 'Musique',
    author: 'Amina Désir',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1000&q=80',
    views: '12,4k',
  },
  {
    id: '2',
    title: 'Carnaval de Fort-de-France : couleurs, défilés et résistance',
    excerpt: 'Une immersion dans les groups à pied, les vidées et la force culturelle martiniquaise.',
    category: 'Carnaval',
    author: 'Jean-Marc Céleste',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1000&q=80',
    views: '9,8k',
  },
  {
    id: '3',
    title: 'De la traite à la créolisation : parcours des sociétés caribéennes',
    excerpt: 'Repères historiques pour comprendre les racines partagées du monde afro-caribéen.',
    category: 'Histoire',
    author: 'Solène Mendy',
    readTime: '12 min',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1000&q=80',
    views: '15,1k',
  },
];

export const recentArticles: Article[] = [
  {
    id: '4',
    title: 'Accras, colombo et bokit : atlas gourmand des Antilles',
    excerpt: 'Recettes, origines et gestes culinaires transmis de génération en génération.',
    category: 'Gastronomie',
    author: 'Nadia Laurent',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80',
    views: '7,2k',
    isOffline: true,
  },
  {
    id: '5',
    title: 'Aimé Césaire et la négritude : une voix pour le monde',
    excerpt: 'Lecture guidée de Cahier d’un retour au pays natal et de son héritage.',
    category: 'Littérature',
    author: 'Malik Ndiaye',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80',
    views: '11,0k',
  },
  {
    id: '6',
    title: 'Les plages volcaniques de la Martinique',
    excerpt: 'Géologie, légendes et paysages entre Anse Céron et la montagne Pelée.',
    category: 'Nature',
    author: 'Leïla Baptiste',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800&q=80',
    views: '6,5k',
    isOffline: true,
  },
  {
    id: '7',
    title: 'Zouk love : de Kassav’ à la scène mondiale',
    excerpt: 'Histoire d’un genre musical né aux Antilles et devenu ambassadeur culturel.',
    category: 'Musique',
    author: 'Chris Moreau',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&q=80',
    views: '8,9k',
  },
];

export const contributions: Contribution[] = [
  {
    id: 'c1',
    user: 'Amina D.',
    action: 'a publié',
    article: 'Les rythmes du gwoka',
    time: 'Il y a 2 h',
    avatar: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&q=80',
  },
  {
    id: 'c2',
    user: 'Malik N.',
    action: 'a proposé une révision',
    article: 'Aimé Césaire et la négritude',
    time: 'Il y a 5 h',
    avatar: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&q=80',
  },
  {
    id: 'c3',
    user: 'Leïla B.',
    action: 'a ajouté des médias',
    article: 'Plages volcaniques',
    time: 'Hier',
    avatar: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=200&q=80',
  },
];

export const stats = [
  { label: 'Articles', value: '1 240', tone: '#FF6F00' },
  { label: 'Contributeurs', value: '386', tone: '#40E0D0' },
  { label: 'Catégories', value: '42', tone: '#F4C95F' },
  { label: 'Hors ligne', value: '58', tone: '#DEB887' },
];

export const navLinks = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'categories', label: 'Catégories' },
  { id: 'explorer', label: 'Explorer' },
  { id: 'contribuer', label: 'Contribuer' },
  { id: 'apropos', label: 'À propos' },
];
