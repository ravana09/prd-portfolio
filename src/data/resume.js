export const resume = {
  headline: 'MERN Full Stack Developer in Coimbatore, open to relocating to Bangalore',
  summary:
    'MERN Stack Developer with 2+ years of experience building and maintaining web applications across travel booking, ERP and content platforms. Builds React.js interfaces and Node.js/Express.js REST APIs, with hands-on experience in MongoDB data modelling, a MongoDB-to-PostgreSQL/TypeScript migration, authentication and security, payment workflows and third-party integrations.',
  experience: [
    {
      title: 'Software Developer, Elevado Softwares Pvt Ltd',
      period: 'Oct 2024 to present, Coimbatore',
      points: [
        'Develop and maintain full-stack web applications using React.js, Node.js, Express.js and MongoDB.',
        'Integrated 6 booking-provider sources plus Stripe payments on one booking platform.',
        'Contributed to migrating the identity module from MongoDB/CommonJS to a PostgreSQL/TypeScript modular monolith.',
        'Fixed security defects found in review, including reset tokens issued before OTP verification and an access-check bug.',
        'Built and deployed client websites, resolve production issues and support mobile teams with API integrations.',
        'Work in Agile sprints with planning, stand-ups and code reviews.',
      ],
    },
    { title: 'MERN Stack Developer (Freelance), bigbitezudio', period: 'Aug 2024 to Oct 2024, Coimbatore', points: [] },
    {
      title: 'MERN Stack Developer Intern, GT Software',
      period: 'Jun 2024 to Aug 2024, Coimbatore',
      points: ['Built a React.js polling website with authentication, custom polls, real-time voting and charted results.'],
    },
    {
      title: 'Health Inspector, Government of Tamil Nadu',
      period: 'Dec 2021 to Dec 2023, Yercaud, Salem',
      points: ['Carried out public health inspections and compliance reporting.'],
    },
  ],
  projects: [
    [
      'Travel & Experiences Booking Platform',
      'Identity features covering users, OTPs, RBAC roles, JWT login with refresh-token rotation, Google ID token verification and Redis-backed rate limiting.',
    ],
    [
      'Steel Manufacturing ERP',
      'Backend APIs and React.js screens for scrap purchase, production, stock, payroll and petty cash. The system spans 39 modules, 195 API endpoints and 46 database tables.',
    ],
    ['Gaming Hub Management Platform', 'Built end to end: REST APIs, MongoDB schemas and a React.js admin panel.'],
    ['Fitness App', 'Backend APIs for authentication, water-intake tracking and real-time notifications, plus the public website.'],
  ],
  skills: [
    ['Frontend', 'React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap'],
    ['Backend', 'Node.js, Express.js, TypeScript, RESTful API design, Zod, Redis'],
    ['Databases', 'MongoDB, Mongoose, aggregation, indexing, PostgreSQL'],
    ['Security', 'JWT, refresh token rotation, RBAC, OTP, Google ID token verification, rate limiting'],
    ['Integrations', 'Stripe, Razorpay, booking provider APIs, SMS, SMTP email'],
    ['Ways of working', 'Postman, Git, GitHub, GitLab, Agile/Scrum, code reviews'],
  ],
  languages: 'English and Tamil',
};
