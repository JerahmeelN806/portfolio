export const services = [
  { title: 'Frontend Development', art: 'hex', description: 'Responsive, accessible and interactive web interfaces using modern frontend technologies.' },
  { title: 'Backend Development', art: 'arches', description: 'REST APIs, authentication systems, database integration and business logic.' },
  { title: 'Full-Stack Development', art: 'rings', description: 'Complete web applications combining modern interfaces with reliable backend architecture.' },
  { title: 'Website Development', art: 'ribbon', description: 'Professional websites for businesses, startups and individuals.' },
] as const;

export const packages = [
  {
    id: 'landing-page', title: 'Landing page development', type: 'Website', scope: 'One focused page',
    description: 'For a product launch, a campaign, or your first public page.',
    deliverables: ['Responsive page design and development', 'Clear calls to action and basic search metadata', 'Launch setup and handoff'],
  },
  {
    id: 'business-website', title: 'Business website development', type: 'Website', scope: 'Multiple pages',
    description: 'For a business that needs room to explain its services and earn trust.',
    deliverables: ['Reusable layouts for core pages', 'Contact form or booking integration', 'Responsive, accessible navigation'],
  },
  {
    id: 'full-stack', title: 'Full-stack web application development', type: 'Web application', scope: 'Application and backend',
    description: 'For a product with accounts, data, and workflows that need to work together.',
    deliverables: ['Interface and application architecture', 'API, database and authentication as scoped', 'Deployment and technical handoff'],
  },
  {
    id: 'custom', title: 'Custom development', type: 'Something else', scope: 'Defined together',
    description: 'For an existing build, a prototype, or a specific feature you need help with.',
    deliverables: ['Review of requirements and existing code', 'Agreed scope and integration plan', 'Implementation, testing and handoff'],
  },
] as const;

export const developmentJourney = [
  { title: 'Web development foundations', description: 'Learned how to turn an idea into a responsive page with HTML, CSS and JavaScript.', label: 'Foundations' },
  { title: 'Personal projects and websites', description: 'Built practice projects and websites for friends, working through layout, debugging and reusable components.', label: 'Independent work' },
  { title: 'Volunteer team collaboration', description: 'Practiced sharing code, working through feedback and coordinating changes with a team.', label: 'Volunteer work' },
  { title: 'Independent full-stack development', description: 'Started connecting interfaces to APIs and databases, then applying those skills in projects like Websy Resume.', label: 'Project work' },
  { title: 'FixFlow', description: 'Exploring service operations through interface prototyping, workflow design and backend planning.', label: 'In progress' },
] as const;
