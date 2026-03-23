import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.',
      image: 'bg-gradient-to-br from-blue-600 to-blue-800',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      link: '#',
      github: '#',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, team workspaces, and advanced filtering capabilities.',
      image: 'bg-gradient-to-br from-purple-600 to-pink-600',
      tags: ['React', 'Firebase', 'TypeScript', 'Tailwind CSS'],
      link: '#',
      github: '#',
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization dashboard with interactive charts, custom reports, and data export functionality.',
      image: 'bg-gradient-to-br from-green-600 to-emerald-600',
      tags: ['React', 'D3.js', 'Express.js', 'MongoDB'],
      link: '#',
      github: '#',
    },
    {
      title: 'Weather Application',
      description: 'Beautiful weather app with location-based forecasts, interactive maps, and multiple weather data sources.',
      image: 'bg-gradient-to-br from-orange-600 to-red-600',
      tags: ['React', 'Weather API', 'Mapbox', 'Redux'],
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Feed',
      description: 'Feature-rich social platform with real-time notifications, image uploads, and infinite scroll feed.',
      image: 'bg-gradient-to-br from-indigo-600 to-purple-600',
      tags: ['React', 'AWS', 'DynamoDB', 'WebSocket'],
      link: '#',
      github: '#',
    },
    {
      title: 'Portfolio Builder',
      description: 'Drag-and-drop portfolio creation tool allowing users to showcase their work with beautiful templates.',
      image: 'bg-gradient-to-br from-cyan-600 to-blue-600',
      tags: ['React', 'Next.js', 'Prisma', 'PostgreSQL'],
      link: '#',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-12">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-background border border-border rounded-lg overflow-hidden hover:border-accent transition-colors"
            >
              {/* Project Image */}
              <div className={`h-40 sm:h-48 ${project.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={project.link}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Live
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-border text-foreground rounded hover:bg-muted transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
