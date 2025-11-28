import { ExternalLink, Github, Clock } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  hasDemo: boolean;
  featured: boolean;
  category: string;
}

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const handleLiveDemoClick = (e: React.MouseEvent, hasDemo: boolean) => {
    if (!hasDemo) {
      e.preventDefault();
      return;
    }
  };

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 hover:transform hover:scale-105">
      {/* Project Image */}
      <div className="aspect-video bg-white/10 relative overflow-hidden">        
        {project.image ? (
            <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                }}
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                    <div className="text-4xl">🚀</div>
                </div>
        )}
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-4">
            {/* Live Demo Button */}
            {project.hasDemo ? (
              <a 
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleLiveDemoClick(e, project.hasDemo)}
                className="p-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors group/demo relative"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            ) : (
              <button 
                className="p-3 bg-white/20 text-white rounded-lg cursor-not-allowed relative group/comingsoon"
                disabled
              >
                <ExternalLink className="w-5 h-5" />
                {/* Coming Soon Tooltip */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black border border-white/20 rounded-lg px-3 py-2 text-sm whitespace-nowrap opacity-0 group-hover/comingsoon:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Coming Soon
                  </div>
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black border-b border-r border-white/20 rotate-45"></div>
                </div>
              </button>
            )}

            {/* GitHub Button */}
            {project.githubUrl ? (
              <a 
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            ) : (
              <button 
                className="p-3 border border-white/20 text-white/50 rounded-lg cursor-not-allowed relative group/comingsoon"
                disabled
              >
                <Github className="w-5 h-5" />
                {/* Coming Soon Tooltip */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black border border-white/20 rounded-lg px-3 py-2 text-sm whitespace-nowrap opacity-0 group-hover/comingsoon:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Code Coming Soon
                  </div>
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black border-b border-r border-white/20 rotate-45"></div>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-white text-black text-sm font-medium rounded-full">
            Featured
          </div>
        )}

        {/* No Demo Badge */}
        {!project.hasDemo && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500/20 text-yellow-300 text-sm font-medium rounded-full border border-yellow-500/30">
            In Progress
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 mb-4 line-clamp-2">
          {project.description}
        </p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span 
              key={tech}
              className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Status Indicator */}
        {!project.hasDemo && (
          <div className="flex items-center gap-2 mb-3 text-yellow-400 text-sm">
            <Clock className="w-4 h-4" />
            Demo Coming Soon
          </div>
        )}

        {/* View Details Button */}
        {/* <button
          onClick={() => onViewDetails(project)}
          className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors group/details"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover/details:translate-x-1 transition-transform" />
        </button> */}
      </div>
    </div>
  );
};

export default ProjectCard;