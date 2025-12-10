import { Music, Mountain, Waves, Trophy } from "lucide-react";

const About = () => {
  const interests = [
    { icon: Music, label: "Piano" },
    { icon: Mountain, label: "Climbing" },
    { icon: Waves, label: "Surfing" },
    { icon: Trophy, label: "Chess" },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">01.</span>
          About Me
          <span className="flex-1 h-px bg-border ml-4" />
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I am an energetic and motivated person with a passion for teamwork and continuous learning, 
              ready to expand both my professional and educational development.
            </p>
            <p>
              I'm highly active, enjoy extreme sports, and have a deep love for music as a pianist. 
              I'm excited to apply my strong communication skills, enthusiasm, and adaptability and 
              contribute to a collaborative team atmosphere.
            </p>
            <p>
              Currently pursuing a Bachelor's degree in Computer Science at EPITA - School of Engineering 
              and Computer Science in Paris, France.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-sm font-mono text-primary uppercase tracking-wider">Interests</h3>
            <div className="grid grid-cols-2 gap-3">
              {interests.map(({ icon: Icon, label }) => (
                <div 
                  key={label}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
