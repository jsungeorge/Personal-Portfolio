export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  date: string;
  location: string;
  bullets: string[];
  tags: string[];
}
