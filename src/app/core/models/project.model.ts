export interface Project {
  id: number;
  title: string;
  shortDescription?: string;
  description: string;
  role: string;
  technologies: string[];
  features: string[];
  responsibilities?: string[];
  image?: string;
  screenshots: string[];
}
