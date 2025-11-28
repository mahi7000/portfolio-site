import { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import projectsData from '../assets/projects-data.json';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [, setSelectedProject] = useState<(typeof projectsData.projects)[0] | null>(null);

  const categories = ['all', 'frontend', 'fullstack', 'react', 'python'];

  const filteredProjects = selectedCategory === 'all' 
    ? projectsData.projects 
    : projectsData.projects.filter(project => 
        project.category === selectedCategory || 
        project.technologies.some(tech => 
          tech.toLowerCase().includes(selectedCategory)
        )
      );

  return (
    <section id="projects" className="min-h-screen py-20 bg-black text-white">
      <div className="container-custom section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="text-white">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills in full-stack development
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg border transition-all duration-200 font-medium capitalize ${
                selectedCategory === category
                  ? 'bg-white text-black border-white'
                  : 'border-white/20 text-gray-300 hover:border-white/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-300 mb-6">
            Interested in seeing more? Check out my GitHub for additional projects and contributions.
          </p>
          <a 
            href="https://github.com/mahi7000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-all duration-200 font-semibold group"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;