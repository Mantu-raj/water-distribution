import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              About Me
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack developer with 5+ years of experience building web applications that users genuinely enjoy using. I believe great software comes from understanding both the technical and human sides of problems.
              </p>
              <p>
                My journey started with a curiosity about how things work. Since then, I've had the opportunity to work across the entire stack—from crafting intuitive interfaces to designing scalable backend systems. I'm particularly passionate about creating performant, accessible experiences that delight users.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, writing about web development, or exploring new technologies. I'm always eager to tackle interesting challenges and collaborate with talented teams.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">50+</div>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </div>
            <div className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">100+</div>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div>
            <div className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">5+</div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">Support Ready</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
