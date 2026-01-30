
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  challenges: string;
  outcome: string;
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export enum Theme {
  DARK = 'dark',
  LIGHT = 'light'
}
