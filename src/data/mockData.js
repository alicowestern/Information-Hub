// Mock data for Information Hub

export const categories = [
  {
    id: 'programming',
    name: 'Programming',
    description: 'Learn various programming languages and frameworks',
    icon: 'Code2',
    color: 'bg-blue-500'
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    description: 'AI, ML, and data science resources',
    icon: 'Bot',
    color: 'bg-purple-500'
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    description: 'AWS, Azure, GCP and cloud technologies',
    icon: 'Cloud',
    color: 'bg-sky-500'
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    description: 'Security, ethical hacking, and protection',
    icon: 'ShieldCheck',
    color: 'bg-red-500'
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    description: 'Frontend, backend, and full-stack resources',
    icon: 'Globe',
    color: 'bg-green-500'
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    description: 'iOS, Android, and cross-platform development',
    icon: 'Smartphone',
    color: 'bg-indigo-500'
  }
];

export const resources = [
  // Web Development - Official Documentation (Major Companies)
  {
    id: '1',
    title: 'React Official Documentation',
    description: 'Comprehensive guide to React library with examples, API references, and best practices. Perfect for beginners and advanced developers.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'react.dev',
    url: 'https://react.dev',
    featured: true,
    tags: ['React', 'JavaScript', 'Frontend', 'Meta'],
    status: 'verified'
  },
  {
    id: '2',
    title: 'Next.js Documentation',
    description: 'The React framework for production. Learn server-side rendering, static site generation, and API routes with Next.js.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'nextjs.org',
    url: 'https://nextjs.org/docs',
    featured: true,
    tags: ['Next.js', 'React', 'SSR', 'Vercel'],
    status: 'verified'
  },
  {
    id: '3',
    title: 'Vue.js Official Guide',
    description: 'Progressive JavaScript framework for building user interfaces. Learn Vue.js from the official documentation with examples and best practices.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'vuejs.org',
    url: 'https://vuejs.org',
    featured: true,
    tags: ['Vue.js', 'JavaScript', 'Frontend', 'Framework'],
    status: 'verified'
  },
  {
    id: '4',
    title: 'Angular Documentation',
    description: 'Learn Angular, a platform and framework for building single-page client applications using HTML and TypeScript.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'angular.io',
    url: 'https://angular.io/docs',
    featured: false,
    tags: ['Angular', 'TypeScript', 'Framework', 'Google'],
    status: 'verified'
  },
  {
    id: '5',
    title: 'Node.js Official Documentation',
    description: 'Learn Node.js, the JavaScript runtime built on Chrome\'s V8 engine. Build scalable network applications and APIs.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'nodejs.org',
    url: 'https://nodejs.org/docs',
    featured: true,
    tags: ['Node.js', 'JavaScript', 'Backend', 'API'],
    status: 'verified'
  },
  {
    id: '6',
    title: 'TypeScript Handbook',
    description: 'JavaScript with syntax for types. Learn TypeScript to build scalable applications with better tooling and error checking.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'typescriptlang.org',
    url: 'https://www.typescriptlang.org/docs',
    featured: false,
    tags: ['TypeScript', 'JavaScript', 'Types', 'Microsoft'],
    status: 'verified'
  },
  {
    id: '7',
    title: 'MDN Web Docs',
    description: 'The most comprehensive resource for web developers. Documentation for HTML, CSS, JavaScript, and web APIs.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'developer.mozilla.org',
    url: 'https://developer.mozilla.org',
    featured: true,
    tags: ['Web', 'Documentation', 'Reference', 'Mozilla'],
    status: 'verified'
  },
  {
    id: '8',
    title: 'Web.dev by Google',
    description: 'Learn modern web development with guides, best practices, and tools from Google. Improve your site\'s performance and user experience.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'web.dev',
    url: 'https://web.dev',
    featured: true,
    tags: ['Web Performance', 'PWA', 'Best Practices', 'Google'],
    status: 'verified'
  },
  {
    id: '9',
    title: 'Tailwind CSS Documentation',
    description: 'A utility-first CSS framework for rapidly building custom user interfaces. Learn to build modern designs without leaving your HTML.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'tailwindcss.com',
    url: 'https://tailwindcss.com/docs',
    featured: false,
    tags: ['CSS', 'Tailwind', 'Styling', 'Utility-first'],
    status: 'verified'
  },
  {
    id: '10',
    title: 'Express.js Guide',
    description: 'Fast, unopinionated, minimalist web framework for Node.js. Learn to build robust APIs and web applications.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'expressjs.com',
    url: 'https://expressjs.com',
    featured: false,
    tags: ['Express', 'Node.js', 'Backend', 'API'],
    status: 'verified'
  },
  {
    id: '11',
    title: 'GraphQL Documentation',
    description: 'A query language for your API. Learn GraphQL to build more efficient and flexible APIs.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'graphql.org',
    url: 'https://graphql.org/learn',
    featured: false,
    tags: ['GraphQL', 'API', 'Query Language', 'Meta'],
    status: 'verified'
  },
  {
    id: '12',
    title: 'Svelte Tutorial',
    description: 'Learn Svelte, a radical new approach to building user interfaces. Write less code, build faster applications.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'svelte.dev',
    url: 'https://svelte.dev/tutorial',
    featured: false,
    tags: ['Svelte', 'JavaScript', 'Framework', 'Frontend'],
    status: 'verified'
  },
  {
    id: '13',
    title: 'Vite Documentation',
    description: 'Next generation frontend tooling. Learn Vite for faster development and optimized production builds.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'vitejs.dev',
    url: 'https://vitejs.dev',
    featured: false,
    tags: ['Vite', 'Build Tool', 'Frontend', 'Fast'],
    status: 'verified'
  },
  {
    id: '14',
    title: 'Redux Documentation',
    description: 'A predictable state container for JavaScript apps. Learn Redux to manage application state effectively.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'redux.js.org',
    url: 'https://redux.js.org',
    featured: false,
    tags: ['Redux', 'State Management', 'React', 'JavaScript'],
    status: 'verified'
  },
  {
    id: '15',
    title: 'Docker Documentation',
    description: 'Learn Docker to containerize your applications. Build, ship, and run distributed applications.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'docs.docker.com',
    url: 'https://docs.docker.com',
    featured: false,
    tags: ['Docker', 'Containers', 'DevOps', 'Deployment'],
    status: 'verified'
  },
  {
    id: '16',
    title: 'Kubernetes Documentation',
    description: 'Complete guide to Kubernetes container orchestration. Learn to deploy, scale, and manage containerized applications.',
    category: 'cloud',
    type: 'Documentation',
    source: 'kubernetes.io',
    url: 'https://kubernetes.io/docs',
    featured: false,
    tags: ['Kubernetes', 'DevOps', 'Containers', 'CNCF'],
    status: 'verified'
  },
  {
    id: '17',
    title: 'AWS Training and Certification',
    description: 'Official AWS training resources, hands-on labs, and certification paths. Learn cloud computing from the industry leader.',
    category: 'cloud',
    type: 'Course',
    source: 'aws.amazon.com',
    url: 'https://aws.amazon.com/training/',
    featured: true,
    tags: ['AWS', 'Cloud', 'Certification', 'Amazon'],
    status: 'verified'
  },
  {
    id: '18',
    title: 'Microsoft Azure Documentation',
    description: 'Comprehensive guides and tutorials for Microsoft Azure cloud platform. Learn cloud services, deployment, and management.',
    category: 'cloud',
    type: 'Documentation',
    source: 'docs.microsoft.com',
    url: 'https://docs.microsoft.com/azure',
    featured: false,
    tags: ['Azure', 'Cloud', 'Microsoft', 'DevOps'],
    status: 'verified'
  },
  {
    id: '19',
    title: 'Google Cloud Platform Documentation',
    description: 'Official documentation for Google Cloud Platform. Learn cloud computing, AI, and data analytics services.',
    category: 'cloud',
    type: 'Documentation',
    source: 'cloud.google.com',
    url: 'https://cloud.google.com/docs',
    featured: false,
    tags: ['GCP', 'Cloud', 'Google', 'AI'],
    status: 'verified'
  },
  {
    id: '20',
    title: 'FreeCodeCamp - Full Stack Curriculum',
    description: 'Free, self-paced coding bootcamp covering HTML, CSS, JavaScript, React, Node.js, and more. Earn certificates as you progress.',
    category: 'web-dev',
    type: 'Course',
    source: 'freecodecamp.org',
    url: 'https://www.freecodecamp.org',
    featured: true,
    tags: ['Full Stack', 'Free', 'Certification', 'Non-profit'],
    status: 'verified'
  },
  {
    id: '21',
    title: 'Coursera - Machine Learning by Stanford',
    description: 'Andrew Ng\'s famous machine learning course. Learn the fundamentals of ML algorithms and their applications.',
    category: 'ai',
    type: 'Course',
    source: 'coursera.org',
    url: 'https://www.coursera.org/learn/machine-learning',
    featured: true,
    tags: ['ML', 'Stanford', 'Andrew Ng', 'Coursera'],
    status: 'verified'
  },
  {
    id: '22',
    title: 'Python.org Official Tutorial',
    description: 'The official Python tutorial. Learn Python programming from the creators of the language.',
    category: 'programming',
    type: 'Documentation',
    source: 'python.org',
    url: 'https://docs.python.org/3/tutorial/',
    featured: false,
    tags: ['Python', 'Programming', 'Official', 'PSF'],
    status: 'verified'
  },
  {
    id: '23',
    title: 'OWASP Top 10 Security Risks',
    description: 'Learn about the most critical web application security risks and how to prevent them. Essential for all developers.',
    category: 'cybersecurity',
    type: 'Documentation',
    source: 'owasp.org',
    url: 'https://owasp.org/www-project-top-ten/',
    featured: false,
    tags: ['Security', 'Web Security', 'Best Practices', 'OWASP'],
    status: 'verified'
  },
  {
    id: '24',
    title: 'Flutter Official Guide',
    description: 'Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
    category: 'mobile',
    type: 'Documentation',
    source: 'flutter.dev',
    url: 'https://flutter.dev',
    featured: false,
    tags: ['Flutter', 'Mobile', 'Cross-platform', 'Google'],
    status: 'verified'
  },
  {
    id: '25',
    title: 'GitHub Learning Lab',
    description: 'Learn GitHub through interactive courses. Master Git, GitHub workflows, and open source collaboration.',
    category: 'web-dev',
    type: 'Course',
    source: 'lab.github.com',
    url: 'https://lab.github.com',
    featured: false,
    tags: ['Git', 'GitHub', 'Version Control', 'Free'],
    status: 'verified'
  },
  {
    id: '26',
    title: 'MongoDB University',
    description: 'Free courses on MongoDB, the popular NoSQL database. Learn to build modern applications with MongoDB.',
    category: 'web-dev',
    type: 'Course',
    source: 'university.mongodb.com',
    url: 'https://university.mongodb.com',
    featured: false,
    tags: ['MongoDB', 'Database', 'NoSQL', 'Free'],
    status: 'verified'
  },
  {
    id: '27',
    title: 'PostgreSQL Official Documentation',
    description: 'Learn PostgreSQL, the world\'s most advanced open source relational database. Essential for backend developers.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'postgresql.org',
    url: 'https://www.postgresql.org/docs',
    featured: false,
    tags: ['PostgreSQL', 'Database', 'SQL', 'Open Source'],
    status: 'verified'
  },
  {
    id: '28',
    title: 'Jest Testing Framework',
    description: 'Learn Jest, a delightful JavaScript testing framework. Write unit tests, integration tests, and more.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'jestjs.io',
    url: 'https://jestjs.io',
    featured: false,
    tags: ['Testing', 'Jest', 'JavaScript', 'Meta'],
    status: 'verified'
  },
  {
    id: '29',
    title: 'Web Accessibility Initiative (WAI)',
    description: 'Learn web accessibility standards and guidelines from W3C. Make your websites usable by everyone.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'w3.org',
    url: 'https://www.w3.org/WAI',
    featured: false,
    tags: ['Accessibility', 'WCAG', 'Inclusive Design', 'W3C'],
    status: 'verified'
  },
  {
    id: '30',
    title: 'JavaScript.info',
    description: 'Modern JavaScript tutorial from the basics to advanced topics with simple but detailed explanations.',
    category: 'web-dev',
    type: 'Course',
    source: 'javascript.info',
    url: 'https://javascript.info',
    featured: true,
    tags: ['JavaScript', 'Tutorial', 'Free', 'Comprehensive'],
    status: 'verified'
  }
];

