const technicalSkills = [
  { name: "Python", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "Vue.js", level: 75 },
  { name: "React", level: 70 },
  { name: ".NET", level: 65 },
  { name: "PostgreSQL", level: 70 },
];

const softSkills = [
  "Teamwork",
  "Problem-solving",
  "Communication",
  "Adaptability",
];

const languages = [
  { name: "Bulgarian", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Advanced (B2)" },
  { name: "German", level: "Intermediate (B1)" },
];

const otherSkills = [
  "Video Filming",
  "Adobe Premiere",
  "Video Editing",
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-secondary/20">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">04.</span>
          Skills
          <span className="flex-1 h-px bg-border ml-4" />
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-6">
              Technical
            </h3>
            <div className="space-y-4">
              {technicalSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Languages */}
          <div>
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-6">
              Languages
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {languages.map((lang) => (
                <div 
                  key={lang.name}
                  className="p-3 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <span className="text-foreground font-medium text-sm">{lang.name}</span>
                  <p className="text-xs text-muted-foreground">{lang.level}</p>
                </div>
              ))}
            </div>
            
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mt-8 mb-4">
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 text-sm text-muted-foreground bg-muted rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider mt-8 mb-4">
              Creative
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherSkills.map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 text-sm text-muted-foreground bg-muted rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
