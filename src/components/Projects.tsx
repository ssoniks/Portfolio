import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "Library Management System",
    description: "Full-stack library management system with user authentication, book/author management, borrowing records, and a deployed REST API integrated with a React frontend.",
    tech: [".NET", "PostgreSQL", "React"],
    type: "Full-Stack",
  },
  {
    title: "Minesweeper Mobile Game",
    description: "Modern Minesweeper game with multiple difficulty levels, timer, haptic feedback, sound effects, smooth animations, and integrated an API-powered leaderboard.",
    tech: ["Java", "Android Studio", "REST API"],
    type: "Mobile",
  },
  {
    title: "Game Recommender Chatbot",
    description: "AI-powered board game recommendation system using local LLM with RAG architecture, featuring JWT authentication, role-based access control, and conversational interface.",
    tech: ["Vue.js", "Flask", "LangChain"],
    type: "AI/ML",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/20">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">02.</span>
          Projects
          <span className="flex-1 h-px bg-border ml-4" />
        </h2>
        
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <Folder className="w-10 h-10 text-primary" />
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                  {project.type}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="text-xs font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
