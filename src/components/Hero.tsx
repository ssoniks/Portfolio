import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container max-w-4xl mx-auto px-6 py-20 relative z-10">
        <div className="space-y-6">
          <p className="text-primary font-mono text-sm tracking-wider animate-fade-up">
            Hi, my name is
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-foreground animate-fade-up animation-delay-100">
            Simeon Kozaliev
          </h1>
          
          <h2 className="text-3xl md:text-5xl font-semibold text-muted-foreground animate-fade-up animation-delay-200">
            Computer Science Student
          </h2>
          
          <p className="max-w-xl text-muted-foreground text-lg leading-relaxed animate-fade-up animation-delay-300">
            Energetic and motivated developer with a passion for teamwork and continuous learning. 
            Currently studying at EPITA in Paris, France.
          </p>
          
          <div className="flex items-center gap-4 text-muted-foreground text-sm animate-fade-up animation-delay-400">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Paris, France
            </span>
          </div>
          
          <div className="flex items-center gap-4 pt-4 animate-fade-up animation-delay-500">
            <a 
              href="mailto:soni.kozaliev@gmail.com"
              className="p-3 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href="tel:+33769899999"
              className="p-3 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/ssoniks"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/Simeon-Kozaliev-81736439a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
