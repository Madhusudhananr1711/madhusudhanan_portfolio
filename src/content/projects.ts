// Project facts are taken from the resume and verified GitHub repositories.

export interface Project {
  id: string
  title: string
  kind: string
  summary: string
  stack: string[]
  highlights: { value: string; label: string }[]
  bullets: string[]
  repoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'course-enrollment',
    title: 'Course Enrollment and Management System',
    kind: 'Full-stack · Spring Boot + React.js',
    summary:
      'A full-stack application engineered and architected independently, with a Spring Boot backend and a React.js frontend.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'JPA/Hibernate', 'MySQL', 'React.js'],
    highlights: [
      { value: '50+', label: 'secured API endpoints' },
      { value: '25%', label: 'system speed gain' },
    ],
    bullets: [
      'Engineered and architected a full-stack application independently, with a Spring Boot backend and React.js frontend, augmenting system speed by 25%.',
      'Implemented RBAC, JPA/Hibernate integration, input validation, and centralized exception handling to secure 50+ API endpoints for production-style deployment.',
    ],
    repoUrl: 'https://github.com/Madhusudhananr1711/Course-Enrollment-Management-System',
  },
  {
    id: 'patient-flow',
    title: 'AI-Based Patient Flow Prediction and Hospital Resource Management',
    kind: 'Full-stack · Spring Boot + React.js · ML + MySQL',
    summary:
      'A full-stack healthcare analytics and hospital resource management platform built with Java, Spring Boot, React.js, and ML algorithms—KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM—to predict patient inflow and optimize hospital resource allocation.',
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'JPA/Hibernate',
      'MySQL',
      'React.js',
      'LSTM',
      'EDA',
      'Feature engineering',
      'REST APIs',
    ],
    highlights: [
      { value: '90%', label: 'inflow prediction accuracy' },
      { value: '+15%', label: 'accuracy from EDA & features' },
      { value: '30%', label: 'faster query execution' },
    ],
    bullets: [
      'Built and evaluated patient inflow prediction using ML algorithms including KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM time-series modeling with 90% accuracy for proactive hospital resource allocation.',
      'Performed exploratory data analysis (EDA) and feature engineering, increasing model prediction accuracy by 15% and validating results.',
      'Engineered a secure full-stack architecture with Java, Spring Boot, Spring Security (JWT), JPA/Hibernate, MySQL, and React.js REST APIs to automate healthcare workflows and improve query execution time by 30%.',
    ],
    repoUrl: 'https://github.com/Madhusudhananr1711/AI-Patient-flow-prediction-and-Hospital-Management-System',
  },
  {
    id: 'workflow',
    title: 'WorkFlow – Full-Stack Project Management & Team Collaboration Platform',
    kind: 'Full-stack · Multi-tenant · React.js + Node.js + MongoDB + Socket.IO',
    summary:
      'A full-stack, multi-tenant project management and team collaboration platform built with React.js, Node.js, Express.js, MongoDB, and Socket.IO to centralize organization workspaces, team workflows, task tracking, real-time notifications, and analytics.',
    stack: [
      'React.js',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt',
      'Socket.IO',
      'Postman',
      'VS Code',
      'Git',
      'GitHub',
      'MongoDB Compass',
    ],
    highlights: [
      { value: '3', label: 'RBAC roles (Admin, Manager, Employee)' },
      { value: '15', label: 'real-time Socket.IO event types' },
      { value: '13', label: 'automated server test suites' },
    ],
    bullets: [
      'Architected a multi-tenant modular monolith with strict organization-level data isolation, MongoDB multi-document transactions, and server-side RBAC (Admin, Manager, Employee) powered by JWT access tokens, rotating HttpOnly refresh cookies, and bcrypt.',
      'Implemented centralized organization workspaces featuring employee invitations, team management, project lifecycle tracking, Kanban/list task workflows, file attachments, comments, and immutable audit history.',
      'Integrated authenticated Socket.IO rooms for real-time notifications and live collaboration alongside RESTful Express.js APIs, Zod validation, and Recharts analytics dashboards for monitoring project progress and team performance.',
    ],
    repoUrl: 'https://github.com/Madhusudhananr1711/WorkFlow',
  },
  {
    id: 'supermarket-analytics',
    title: 'Supermarket Sales Analytics',
    kind: 'Data analytics · SQL + Power BI (internship work)',
    summary:
      'Sales analysis completed during the Data Analytics internship at Retech Solution Pvt Ltd.',
    stack: ['SQL', 'MySQL', 'Excel', 'Power BI'],
    highlights: [
      { value: '10K+', label: 'rows analysed' },
      { value: '5', label: 'interactive dashboards' },
      { value: '20%', label: 'less reporting time' },
    ],
    bullets: [
      'Analyzed 10K+ rows of supermarket sales data using SQL, MySQL, Excel, and Power BI to identify sales trends and optimize inventory insights.',
      'Constructed 5 interactive Power BI dashboards and SQL-based reports, supporting data-driven decision-making and reducing reporting time by 20%.',
    ],
    repoUrl: 'https://github.com/Madhusudhananr1711/Supermarket-Sales-Profit-Dashboard-Power-BI-',
  },
]
