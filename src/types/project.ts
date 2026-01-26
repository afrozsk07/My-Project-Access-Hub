export interface Project {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
  status: 'Live' | 'In Development' | 'Beta' | 'Archived' | 'Ideation';
  credentials?: {
    admin: {
      email: string;
      password: string;
    };
    user: {
      email: string;
      password: string;
      role: string;
    };
  };
}