export interface Book {
  id: string;
  name: string;
  author: string;
  available: boolean;
}

export type NavSection = 'home' | 'books' | 'issue' | 'return';
export type BookFilter = 'all' | 'available' | 'issued';
