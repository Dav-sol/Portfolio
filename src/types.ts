export interface Technology {
  name: string;
  icon: string;
}

export interface Metric {
  accuracy?: string;
  performance?: string;
  impact?: string;
  conversion?: string;
}

export interface ProjectDetails {
  context: string;
  technologies: Technology[];
  features: string[];
  challenges: string[];
  metrics: Metric;
}

export interface ProjectLinks {
  github?: string | null;
  demo?: string | null;
  live?: string | null;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  tags: string[];
  details: ProjectDetails;
  links: ProjectLinks;
  image?: string;
}

export interface Skill {
  name: string;
}
