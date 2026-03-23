import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/10 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="text-sm font-semibold text-accent uppercase tracking-wider">
              Welcome to my portfolio
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Hi, I'm a <span className="text-accent">Full Stack Developer</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              I craft beautiful, performant web experiences that solve real problems. Combining design thinking with solid engineering to build products that users love.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              View My Work
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground hover:bg-muted transition-colors rounded-lg font-medium"
            >
              Get In Touch
            </a>
          </div>

          {/* Tech Stack Preview */}
          <div className="pt-16 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4 font-medium">Tech Stack</p>
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Next.js'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
