// Outcome figures come from the resume and verified repository implementations.
// The challenge / approach / trade-off text describes the engineering approach behind each project.

export interface CaseStudy {
  id: string
  title: string
  project: string
  challenge: string
  approach: string[]
  tradeoffs: string[]
  outcome: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'secure-api',
    title: 'Securing 50+ endpoints consistently',
    project: 'Course Enrollment and Management System',
    challenge:
      'With dozens of endpoints, security checks written one at a time drift apart: one forgotten rule leaves a hole, and different handlers report errors differently.',
    approach: [
      'Authenticate once in a JWT filter so no controller ever sees an unauthenticated request.',
      'Express authorization as role rules (RBAC) rather than ad-hoc if-statements inside services.',
      'Validate DTOs at the controller edge and route every failure through a centralized exception handler.',
    ],
    tradeoffs: [
      'Stateless JWTs scale simply, but a token stays valid until it expires, so lifetimes should be short.',
      'Role-level checks are easy to reason about but coarser than per-resource ownership rules, which belong in the service layer.',
    ],
    outcome: [
      '50+ RESTful APIs secured with JWT and RBAC.',
      'Input validation and exception handling improved code quality and application reliability.',
    ],
  },
  {
    id: 'schema',
    title: 'Designing a schema that stays fast and consistent',
    project: 'Course Enrollment and Management System',
    challenge:
      'Enrollment data touches students, courses and the relationships between them. Duplicated or loosely constrained data leads to inconsistent records and slower queries.',
    approach: [
      'Normalize tables so each fact is stored once.',
      'Let the database enforce integrity with keys and unique constraints, not only application code.',
      'Map entities with JPA/Hibernate and keep queries in repositories.',
    ],
    tradeoffs: [
      'Normalization means more joins; it pays off in integrity and, with sensible keys and indexes, in query efficiency.',
      'ORM convenience can hide inefficient queries, so it is worth checking what Hibernate actually runs.',
    ],
    outcome: [
      'Normalized MySQL schemas improved data integrity and query efficiency by 30%.',
      'Enrollment efficiency increased by 25%.',
    ],
  },
  {
    id: 'forecast',
    title: 'Forecasting patient inflow & hospital resource allocation',
    project: 'AI-Based Patient Flow Prediction and Hospital Resource Management',
    challenge:
      'Hospitals need to anticipate patient inflow to allocate resources, and raw time-series data rarely arrives ready for predictive models or automated clinical workflows.',
    approach: [
      'Explore the data first (EDA) and engineer temporal features before modeling.',
      'Apply and evaluate ML algorithms—KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM—to improve inflow prediction and resource scheduling.',
      'Expose predictions securely through Java, Spring Boot, Spring Security (JWT), JPA/Hibernate, MySQL, and React.js REST APIs.',
    ],
    tradeoffs: [
      'Combining ensemble, heuristic, and sequential ML models (KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM) balances interpretability, optimization, and forecasting power.',
      'Accuracy on historical data must be continuously validated alongside normalized MySQL storage to keep clinical dashboards responsive.',
    ],
    outcome: [
      'Patient inflow predicted with 90% accuracy.',
      'EDA and feature engineering increased prediction accuracy by 15%.',
      'Query execution time improved by 30% with MySQL and REST API integration.',
    ],
  },
  {
    id: 'workflow-multitenant',
    title: 'Multi-tenant isolation & real-time collaboration in WorkFlow',
    project: 'WorkFlow – Full-Stack Project Management & Team Collaboration Platform',
    challenge:
      'In a centralized workspace hosting multiple organizations, every REST endpoint, MongoDB query, file upload, and Socket.IO room subscription must strictly prevent cross-tenant data leaks.',
    approach: [
      'Model roles (ADMIN, MANAGER, EMPLOYEE) on organization-scoped Membership records rather than global User records, enforced by server-side middleware on every request.',
      'Use MongoDB multi-document transactions for onboarding and membership mutations, plus short-lived JWT access tokens paired with rotating HttpOnly refresh token families.',
      'Keep Express REST APIs as the single write path and emit post-commit Socket.IO events scoped to verified organization, project, and user rooms.',
    ],
    tradeoffs: [
      'Server-side membership lookups and multi-document transactions add modest query overhead and require a MongoDB replica set, in exchange for strict tenant isolation and auditability.',
      'Keeping JWT access tokens in memory prevents localStorage token theft, requiring transparent refresh-cookie rotation on page reload.',
    ],
    outcome: [
      '3 RBAC roles (Admin, Manager, Employee) enforced with server-side tenant and project guards.',
      '15 real-time Socket.IO events and persisted notifications synchronized with REST state.',
      '13 automated server unit and integration test suites covering auth, RBAC, isolation, tasks, and Socket.IO.',
    ],
  },
  {
    id: 'analytics',
    title: 'Turning sales data into decisions',
    project: 'Supermarket Sales Analytics',
    challenge:
      'Ten thousand-plus rows of sales data are hard to act on in raw form, and manual reporting is slow.',
    approach: [
      'Query and shape the data with SQL and MySQL; use Excel for quick checks.',
      'Build interactive Power BI dashboards and SQL-based reports for trends and inventory insights.',
    ],
    tradeoffs: [
      'Interactive dashboards trade a one-off report for something that needs maintaining as the data changes.',
    ],
    outcome: [
      '10K+ rows analysed; 5 interactive Power BI dashboards built.',
      'Reporting time reduced by 20%.',
    ],
  },
]
