import { Mail, Github, Linkedin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="container max-w-2xl mx-auto text-center">
        <p className="text-primary font-mono text-sm mb-4">05. What's Next?</p>
        <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          I'm currently looking for new opportunities and my inbox is always open. 
          Whether you have a question or just want to say hi, I'll do my best to get back to you!
        </p>
        
        <a 
          href="mailto:sonii.kozzaliev@gmail.com"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors font-medium"
        >
          <Mail className="w-4 h-4" />
          Say Hello
        </a>
        
        <div className="flex items-center justify-center gap-6 mt-12">
          <a 
            href="mailto:sonii.kozzaliev@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a 
            href="tel:+33769899999"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Phone"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a 
            href="https://github.com/roniks"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href="https://www.linkedin.com/in/Samuil-Kozakov-81736439a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
