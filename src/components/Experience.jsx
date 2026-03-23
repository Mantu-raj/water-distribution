import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications and mentoring junior developers on best practices.',
      skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Co',
      period: '2020 - 2022',
      description: 'Built and maintained multiple client-facing applications, improving performance by 40% through optimization.',
      skills: ['React', 'Express.js', 'MongoDB', 'Docker'],
    },
    {
      role: 'Junior Developer',
      company: 'StartUp Labs',
      period: '2019 - 2020',
      description: 'Developed frontend features and contributed to backend APIs for early-stage SaaS products.',
      skills: ['JavaScript', 'React', 'Node.js', 'Firebase'],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-muted/30 p-6 sm:p-8 rounded-lg border border-border hover:border-accent transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-accent font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {exp.period}
                </span>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full"
                  >
                    <CheckCircle2 size={14} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
