import { projects } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Theme Toggle */}
      <div className="flex justify-end mb-6">
        <ThemeToggle />
      </div>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          My Project Access Hub
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore portfolio projects with direct access to live demos and source code.
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Each project showcases different technologies and problem-solving approaches.
        </p>
      </div>
    
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
  
      {/* Footer */}
      <footer className="text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-8">
        <p>Built for recruiters and hiring managers to easily access project demos and source code.</p>
      </footer>
    </main>
  );
}