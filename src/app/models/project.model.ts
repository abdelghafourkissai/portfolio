export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string; // optional: not every project has a demo
}