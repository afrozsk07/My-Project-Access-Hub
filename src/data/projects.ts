import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    slug: 'feddebugllm',
    title: 'FedDebugLLM',
    description: 'A federated learning based LLM debugging system that enables collaborative debugging across distributed environments while maintaining data privacy and security.',
    shortDescription: 'Federated learning + LLM based debugging system',
    technologies: ['Python', 'TensorFlow', 'Flask', 'Docker'],
    liveUrl: 'https://github.com/afrozsk07',
    githubUrl: 'https://github.com/afrozsk07',
    category: 'Machine Learning',
    status: 'In Development'
  },
  {
    slug: 'employee-attendance-system',
    title: 'Employee Attendance System',
    description: 'A full-stack employee attendance tracking system with role-based access control including work hours calculation, attendance status determination, and leave approval workflows',
    shortDescription: 'Employee attendance tracking platform',
    technologies: ['React', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    liveUrl: 'https://attendance-frontend-beta-plum.vercel.app/',
    githubUrl: 'https://github.com/afrozsk07/Employee-Attendance-System',
    category: 'Enterprise Software',
    status: 'Live',
    credentials: {
      admin: {
        email: 'manager@example.com',
        password: 'manager123'
      },
      user: {
        email: 'employee@example.com',
        password: 'employee123',
        role: 'Employee'
      }
    }
  },
  {
    slug: 'greensync',
    title: 'GreenSync',
    description: 'A comprehensive waste management platform connecting users with waste collection services. Features include real-time tracking, role-based access control, collection management, and analytics dashboards.',
    shortDescription: 'Sustainability-focused waste management solution',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase Authentication', 'Recharts'],
    liveUrl: 'https://greensync-phi.vercel.app/',
    githubUrl: 'https://github.com/afrozsk07/GreenSync',
    category: 'Environmental Tech',
    status: 'Live',
    credentials: {
      admin: {
        email: 'admin@greensync.com',
        password: 'admin123'
      },
      user: {
        email: 'user1@greensync.com',
        password: '123user1',
        role: 'User'
      }
    }
  },
  {
    slug: 'gamehub',
    title: 'GameHub',
    description: 'A multi-game platform featuring various interactive games, and puzzles for an engaging gaming experience.',
    shortDescription: 'Multi-game platform',
    technologies: ['Python', 'Flask', 'HTML5', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://game-hub-rho-liart-39.vercel.app/',
    githubUrl: 'https://github.com/afrozsk07/GameHub',
    category: 'Gaming',
    status: 'Live'
  },
  {
    slug: 'ebms',
    title: 'EBMS (Emergency Blood Mobilization System)',
    description: 'A comprehensive emergency blood mobilization system designed to connect blood donors, hospitals, and blood banks in critical situations. The platform will feature real-time blood availability tracking, emergency alerts, donor management, and location-based matching to save lives during medical emergencies.',
    shortDescription: 'Emergency blood mobilization and donor management platform',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Android Studio', 'Google Maps API', 'Push Notifications'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'Healthcare',
    status: 'Ideation'
  }
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

export const getAllProjectSlugs = (): string[] => {
  return projects.map(project => project.slug);
};