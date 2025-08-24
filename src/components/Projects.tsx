import { ExternalLink, Github, Eye } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  period: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Data Structure Visualizer',
      description: 'Developed an interactive web application to visualize core data structures like Linked Lists, Trees, Graphs, and Stacks. Integrated a live code editor to allow users to write operations and see real-time visualizations with step-by-step animations to improve user understanding of algorithm flow.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      technologies: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'C++'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      period: 'Mar 2025 – present',
    },
    {
      id: 2,
      title: 'ALPHA – AI-powered Language Processing',
      description: 'Building a smart, voice-activated personal assistant to automate software development and daily tasks using natural language commands. Implemented a custom NLU engine using spaCy to interpret English/Hindi commands with planned integration with OpenAI and Gemini Live APIs.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
      technologies: ['Python', 'Spacy', 'C++', 'OpenAI', 'Google Gemini'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      period: 'Apr 2025 – present',
    },
  ];

  return (
    <section id="projects" className="section-padding gradient-bg">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in AI automation, data structures, and full-stack development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card group hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
                  >
                    <Github size={20} className="text-white" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
                  >
                    <Eye size={20} className="text-white" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span className="text-sm text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {project.period}
                  </span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-surface/50 text-primary text-sm rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex space-x-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-primary-light transition-colors duration-200 text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-primary-light transition-colors duration-200 text-sm font-medium"
                  >
                    <Eye size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            I'm constantly working on new projects and learning new technologies. 
            Check out my GitHub for more of my work!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
