export const skillGroups = {
  Backend: ['Node.js', 'Express.js', 'TypeScript', 'REST APIs', 'Zod', 'JavaScript ES6+'],
  Frontend: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'],
  Database: ['MongoDB', 'PostgreSQL'],
  Caching: ['Redis'],
  Integrations: ['Stripe', 'Razorpay', 'Provider APIs'],
  Deployment: ['CI/CD', 'AWS EC2'],
  Tools: ['Git', 'GitHub', 'GitLab', 'Agile'],
};

// skill -> project slug -> how it was used there
export const skillUsage = {
  'Node.js': {
    'booking-platform': 'Platform and auth APIs',
    'steel-erp': 'Plant workflow APIs',
    'travel-services': 'Backend services',
    'gaming-hub': 'REST APIs',
    'fitness-backend': 'App backend',
  },
  'Express.js': {
    'steel-erp': 'REST APIs',
    'travel-services': 'REST APIs',
    'gaming-hub': 'REST APIs',
    'fitness-backend': 'REST APIs',
  },
  TypeScript: {
    'booking-platform': 'Identity module',
  },
  'REST APIs': {
    'booking-platform': 'Tested with Postman',
    'steel-erp': 'Five plant areas',
    'travel-services': 'Service APIs',
    'gaming-hub': 'Full API',
    'fitness-backend': 'Login and tracking',
  },
  Zod: {
    'booking-platform': 'Checks auth requests',
  },
  'React.js': {
    'booking-platform': 'Platform interface',
    'steel-erp': 'Plant and accounts screens',
    'travel-services': 'Interfaces and admin',
    'gaming-hub': 'Admin panel',
    'fitness-website': 'Whole website',
  },
  MongoDB: {
    'booking-platform': 'Original identity store',
    'travel-services': 'Service data',
    'gaming-hub': 'Schema design',
    'fitness-backend': 'App data',
  },
  PostgreSQL: {
    'booking-platform': 'Migrated identity module',
    'travel-services': 'Service data',
  },
  Redis: {
    'booking-platform': 'Backs rate limiting',
  },
  Stripe: {
    'booking-platform': 'Booking payments',
  },
  Razorpay: {
    'travel-services': 'Service payments',
  },
  'Provider APIs': {
    'booking-platform': 'Five outside providers',
  },
};

export const stripSkills = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'TypeScript', 'Redis', 'Stripe', 'Razorpay', 'REST APIs'];
