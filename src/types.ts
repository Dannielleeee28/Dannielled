/** SHARED TYPES: the shape of the data in src/data. `?` means optional. */
export interface Link { label: string; href: string; }
export interface Social { name: string; href: string; }
export interface Project { url: string; image: string; title: string; category: string; description: string; }
export interface TechGroup { category: string; items: string[]; }
export interface Service { title: string; description: string; bullets: string[]; }
