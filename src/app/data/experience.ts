export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'Telecommunications Regulatory Authority (TRA)',
    position: 'Freelance Full-Stack Web Developer / .NET Full-Stack Trainee',
    period: 'August 2026 - Present',
    description:
      'Working on Nafadh, TRA’s internal centralized training and professional development digital platform connecting trainees, trainers, supervisors, and departments.',
    responsibilities: [
      'Developed and maintained Trainee Portal interfaces using Angular 19, TypeScript, HTML, and CSS.',
      'Integrated frontend user interfaces with backend services through robust C# and ASP.NET Core RESTful APIs.',
      'Handled platform data management using SQL Server, Entity Framework Core, and LINQ.',
      'Implemented and tested dashboard features displaying trainee progress, program status, profile management, and CV handling.',
      'Contributed to testing, troubleshooting, and maintaining key features including tasks, projects, attendance tracking, and certificate downloads.',
      'Developed and tested notification workflows, announcements, support requests, and interactive help features.',
      'Performed rigorous system testing and debugging to resolve frontend-backend integration issues, ensuring smooth user experience and high reliability.',
      'Collaborated closely with the development team across all software development life cycle (SDLC) stages using Git and GitHub for version control.',
    ],
    technologies: [
      'Angular 19',
      'TypeScript',
      'ASP.NET Core',
      'C#',
      'SQL Server',
      'Entity Framework Core',
      'RESTful APIs',
      'Git',
      'GitHub',
    ],
  },
];
