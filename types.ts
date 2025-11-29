export interface Server {
  id: string;
  name: string;
  url: string;
}

export interface Content {
  id: string;
  title: string;
  description: string;
  posterUrl: string; // Vertical image for cards
  backdropUrl: string; // Horizontal image for hero/player
  year: number;
  rating: number;
  type: 'movie' | 'series';
  category: 'arabic' | 'foreign';
  servers: Server[];
  addedAt: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}