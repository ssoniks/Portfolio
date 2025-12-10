import { Briefcase, GraduationCap, ExternalLink } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "Summer Intern",
    company: "GenCloud",
    location: "Sofia, Bulgaria",
    date: "May 2024 – Aug 2024",
    description: "Worked in a team of software developers on creating a functional application for the management system of a printing house.",
  },
  {
    type: "work",
    title: "Co-founder, Filmer",
    company: "September",
    location: "Sofia, Bulgaria",
    date: "Jan 2021 – Present",
    description: "Created a skateboarding team brand. Traveled around Europe and documented skateboarding.",
    link: "https://www.youtube.com/watch?v=pTmUmLpeh5Q&t=26s",
  },
];

const education = [
  {
    title: "Bachelor of Computer Science",
    institution: "EPITA - School of Engineering and Computer Science",
    location: "Paris, France",
    date: "Sep 2023 – Present",
  },
  {
    title: "High School Diploma",
    institution: "Lycée Français Alphonse de Lamartine",
    location: "Sofia, Bulgaria",
    date: "Sep 2018 – Jun 2023",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">03.</span>
          Experience
          <span className="flex-1 h-px bg-border ml-4" />
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-6 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Work
            </h3>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.title} className="relative pl-6 border-l border-border hover:border-primary/50 transition-colors">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs font-mono text-muted-foreground">{exp.date}</span>
                  <h4 className="text-foreground font-medium mt-1">{exp.title}</h4>
                  <p className="text-sm text-primary">{exp.company}</p>
                  <p className="text-xs text-muted-foreground">{exp.location}</p>
                  <p className="text-sm text-muted-foreground mt-2">{exp.description}</p>
                  {exp.link && (
                    <a 
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2"
                    >
                      Watch Video <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div>
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-6 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.title} className="relative pl-6 border-l border-border hover:border-primary/50 transition-colors">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs font-mono text-muted-foreground">{edu.date}</span>
                  <h4 className="text-foreground font-medium mt-1">{edu.title}</h4>
                  <p className="text-sm text-primary">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
