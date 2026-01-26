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
  {
    id: '1',
    title: 'React Official Documentation',
    description: 'Comprehensive guide to React library with examples, API references, and best practices. Perfect for beginners and advanced developers.',
    category: 'programming',
    type: 'Documentation',
    source: 'react.dev',
    url: 'https://react.dev',
    featured: true,
    tags: ['React', 'JavaScript', 'Frontend'],
    status: 'verified'
  },
  {
    id: '2',
    title: 'FreeCodeCamp - Full Stack Curriculum',
    description: 'Free, self-paced coding bootcamp covering HTML, CSS, JavaScript, React, Node.js, and more. Earn certificates as you progress.',
    category: 'web-dev',
    type: 'Course',
    source: 'freecodecamp.org',
    url: 'https://www.freecodecamp.org',
    featured: true,
    tags: ['Full Stack', 'Free', 'Certification'],
    status: 'verified'
  },
  {
    id: '3',
    title: 'AWS Training and Certification',
    description: 'Official AWS training resources, hands-on labs, and certification paths. Learn cloud computing from the industry leader.',
    category: 'cloud',
    type: 'Course',
    source: 'aws.amazon.com',
    url: 'https://aws.amazon.com/training/',
    featured: true,
    tags: ['AWS', 'Cloud', 'Certification'],
    status: 'verified'
  },
  {
    id: '4',
    title: 'Fast.ai - Practical Deep Learning',
    description: 'Free deep learning course that teaches you how to build and train neural networks using modern best practices.',
    category: 'ai',
    type: 'Course',
    source: 'fast.ai',
    url: 'https://www.fast.ai',
    featured: true,
    tags: ['Deep Learning', 'ML', 'Python'],
    status: 'verified'
  },
  {
    id: '5',
    title: 'OWASP Top 10 Security Risks',
    description: 'Learn about the most critical web application security risks and how to prevent them. Essential for all developers.',
    category: 'cybersecurity',
    type: 'Documentation',
    source: 'owasp.org',
    url: 'https://owasp.org/www-project-top-ten/',
    featured: false,
    tags: ['Security', 'Web Security', 'Best Practices'],
    status: 'verified'
  },
  {
    id: '6',
    title: 'MDN Web Docs',
    description: 'The most comprehensive resource for web developers. Documentation for HTML, CSS, JavaScript, and web APIs.',
    category: 'web-dev',
    type: 'Documentation',
    source: 'developer.mozilla.org',
    url: 'https://developer.mozilla.org',
    featured: false,
    tags: ['Web', 'Documentation', 'Reference'],
    status: 'verified'
  },
  {
    id: '7',
    title: 'Flutter Official Guide',
    description: 'Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
    category: 'mobile',
    type: 'Documentation',
    source: 'flutter.dev',
    url: 'https://flutter.dev',
    featured: false,
    tags: ['Flutter', 'Mobile', 'Cross-platform']
  },
  {
    id: '8',
    title: 'Coursera - Machine Learning by Stanford',
    description: 'Andrew Ng\'s famous machine learning course. Learn the fundamentals of ML algorithms and their applications.',
    category: 'ai',
    type: 'Course',
    source: 'coursera.org',
    url: 'https://www.coursera.org/learn/machine-learning',
    featured: false,
    tags: ['ML', 'Stanford', 'Andrew Ng']
  },
  {
    id: '9',
    title: 'Kubernetes Documentation',
    description: 'Complete guide to Kubernetes container orchestration. Learn to deploy, scale, and manage containerized applications.',
    category: 'cloud',
    type: 'Documentation',
    source: 'kubernetes.io',
    url: 'https://kubernetes.io/docs/',
    featured: false,
    tags: ['Kubernetes', 'DevOps', 'Containers']
  },
  {
    id: '10',
    title: 'The Odin Project',
    description: 'A free, open-source curriculum for learning full-stack web development. Community-driven and project-based.',
    category: 'web-dev',
    type: 'Course',
    source: 'theodinproject.com',
    url: 'https://www.theodinproject.com',
    featured: false,
    tags: ['Full Stack', 'Free', 'Open Source']
  },
  {
    id: '11',
    title: 'TryHackMe - Cybersecurity Training',
    description: 'Hands-on cybersecurity training platform. Learn ethical hacking, penetration testing, and security concepts through interactive labs.',
    category: 'cybersecurity',
    type: 'Course',
    source: 'tryhackme.com',
    url: 'https://tryhackme.com',
    featured: false,
    tags: ['Ethical Hacking', 'Security', 'Hands-on']
  },
  {
    id: '12',
    title: 'Python.org Official Tutorial',
    description: 'The official Python tutorial. Learn Python programming from the creators of the language.',
    category: 'programming',
    type: 'Documentation',
    source: 'python.org',
    url: 'https://docs.python.org/3/tutorial/',
    featured: false,
    tags: ['Python', 'Programming', 'Official']
  }
];

