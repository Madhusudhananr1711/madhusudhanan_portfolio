// System architecture definitions for portfolio projects:
// 1. Course Enrollment and Management System (Spring Boot + React)
// 2. AI-Based Patient Flow Prediction and Hospital Resource Management (Java + Spring Boot + React.js + ML + MySQL)

export interface ArchitectureLayer {
  id: string
  name: string
  tech: string
  role: string
  responsibilities: string[]
  snippet: string
  lang: string
  type: 'frontend' | 'security' | 'api' | 'business' | 'persistence' | 'database' | 'ml'
}

export interface CrossCuttingConcern {
  id: string
  title: string
  concept: string
  implementation: string
  benefit: string
  codeSnippet: string
  lang: string
}

export interface ArchitectureSystem {
  id: string
  title: string
  subtitle: string
  badge: string
  summary: string
  layers: ArchitectureLayer[]
  crossCutting: CrossCuttingConcern[]
}

export const courseEnrollmentSystem: ArchitectureSystem = {
  id: 'course-enrollment',
  title: 'Course Enrollment and Management System',
  subtitle: 'Enterprise Full-Stack Architecture · Spring Boot 3 & React',
  badge: 'Production-Style Tiered Architecture',
  summary:
    'A robust, multi-tier monolithic architecture designed with clear separation of concerns. Requests flow from a React SPA through a stateless JWT security filter, into validated REST controllers, transactional business services, JPA repositories, and normalized MySQL tables.',
  layers: [
    {
      id: 'client',
      name: 'React 19 Client SPA',
      tech: 'React · TypeScript · Tailwind CSS · Axios/Fetch',
      role: 'Renders the responsive user interface, manages state, and orchestrates client-side routing and token lifecycle.',
      responsibilities: [
        'Collects student/admin credentials and receives signed JWT access tokens.',
        'Injects Authorization: Bearer <token> in HTTP request headers via interceptors.',
        'Provides instant client-side route guards based on JWT role claims, while relying strictly on server-side authority.',
        'Handles 401 Unauthorized by clearing session state and gracefully routing to login.',
      ],
      lang: 'ts',
      type: 'frontend',
      snippet: `// Client-side API client with JWT bearer interceptor
const apiClient = axios.create({ baseURL: '/api' });

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);`,
    },
    {
      id: 'security',
      name: 'Spring Security 6 & JWT Filter',
      tech: 'Spring Security · OncePerRequestFilter · JJWT',
      role: 'Intercepts incoming HTTP requests, validates token signatures, and populates the SecurityContextHolder before reaching controllers.',
      responsibilities: [
        'Extracts the Bearer JWT token from the Authorization header.',
        'Validates token cryptographic signature using HMAC-SHA256 and checks expiration claims.',
        'Constructs an authenticated UsernamePasswordAuthenticationToken and sets it in SecurityContextHolder.',
        'Rejects missing, expired, or tampered tokens with a structured 401 Unauthorized before controllers run.',
      ],
      lang: 'java',
      type: 'security',
      snippet: `@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

  private final JwtTokenService jwtTokenService;
  private final UserDetailsService userDetailsService;

  @Override
  protected void doFilterInternal(HttpServletRequest request,
                                  HttpServletResponse response,
                                  FilterChain filterChain) throws ServletException, IOException {
    final String authHeader = request.getHeader("Authorization");
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
      String token = authHeader.substring(7);
      if (jwtTokenService.isTokenValid(token)) {
        String username = jwtTokenService.extractUsername(token);
        UserDetails userDetails = userDetailsService.loadUserByUsername(username);
        var authToken = new UsernamePasswordAuthenticationToken(
            userDetails, null, userDetails.getAuthorities());
        authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
        SecurityContextHolder.getContext().setAuthentication(authToken);
      }
    }
    filterChain.doFilter(request, response);
  }
}`,
    },
    {
      id: 'controller',
      name: 'REST Controller Layer',
      tech: '@RestController · @PreAuthorize · Bean Validation (JSR-380)',
      role: 'Exposes HTTP endpoints, enforces role-based access control (RBAC), and validates payload schemas.',
      responsibilities: [
        'Maps HTTP verbs (GET, POST, PUT, DELETE) and URL paths to Java methods.',
        'Enforces method-level authorization using @PreAuthorize("hasRole(\'ADMIN\')").',
        'Validates request DTOs at the perimeter using @Valid (@NotBlank, @Size, @Min, @Max).',
        'Returns typed ResponseEntity with appropriate HTTP status codes (200, 201, 204).',
      ],
      lang: 'java',
      type: 'api',
      snippet: `@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

  private final CourseService courseService;

  @PostMapping
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<CourseResponseDto> createCourse(
      @Valid @RequestBody CreateCourseRequest request) {
    CourseResponseDto created = courseService.createCourse(request);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
  }

  @GetMapping
  public ResponseEntity<List<CourseResponseDto>> getAllCourses() {
    return ResponseEntity.ok(courseService.getAllCourses());
  }
}`,
    },
    {
      id: 'service',
      name: 'Service Layer (Business Logic)',
      tech: '@Service · @Transactional · Domain Exceptions',
      role: 'Encapsulates business rules, orchestrates data transformations, and controls database transactions.',
      responsibilities: [
        'Enforces domain invariants: verifies course existence, validates capacity, prevents duplicate enrollment.',
        'Demarcates atomic transaction boundaries with @Transactional to ensure rollbacks on errors.',
        'Throws semantic business exceptions (e.g. CourseFullException, DuplicateEnrollmentException).',
        'Maps domain entities to client-safe DTOs to hide internal database schema details.',
      ],
      lang: 'java',
      type: 'business',
      snippet: `@Service
@RequiredArgsConstructor
public class EnrollmentServiceImpl implements EnrollmentService {

  private final CourseRepository courseRepository;
  private final EnrollmentRepository enrollmentRepository;

  @Override
  @Transactional
  public EnrollmentDto enrollStudent(String studentEmail, Long courseId) {
    Course course = courseRepository.findById(courseId)
        .orElseThrow(() -> new ResourceNotFoundException("Course not found: " + courseId));

    if (enrollmentRepository.existsByStudentEmailAndCourseId(studentEmail, courseId)) {
      throw new ConflictException("Student is already enrolled in this course");
    }

    if (course.getEnrolledCount() >= course.getCapacity()) {
      throw new CourseFullException("Course " + course.getTitle() + " has reached maximum capacity");
    }

    course.incrementEnrolled();
    Enrollment enrollment = enrollmentRepository.save(new Enrollment(studentEmail, course));
    return EnrollmentMapper.toDto(enrollment);
  }
}`,
    },
    {
      id: 'repository',
      name: 'Persistence / Repository Layer',
      tech: 'Spring Data JPA · Hibernate ORM · JPQL',
      role: 'Abstracts database access behind typed interfaces and generates optimized SQL queries.',
      responsibilities: [
        'Extends JpaRepository to inherit standard CRUD operations and pagination out of the box.',
        'Defines custom queries using derived method naming and explicit JPQL/SQL.',
        'Employs pessimistic/optimistic locking where concurrency control is vital.',
        'Prevents N+1 query problems using fetch joins and EntityGraphs.',
      ],
      lang: 'java',
      type: 'persistence',
      snippet: `public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

  boolean existsByStudentEmailAndCourseId(String studentEmail, Long courseId);

  @Query("SELECT e FROM Enrollment e JOIN FETCH e.course WHERE e.studentEmail = :email")
  List<Enrollment> findAllByStudentEmailWithCourse(@Param("email") String email);

  @Query("SELECT COUNT(e) FROM Enrollment e WHERE e.course.id = :courseId")
  long countByCourseId(@Param("courseId") Long courseId);
}`,
    },
    {
      id: 'database',
      name: 'MySQL Relational Database',
      tech: 'MySQL 8.0 · InnoDB Engine · Normalized Schema',
      role: 'Stores persistent application state with ACID guarantees, foreign keys, and indexes.',
      responsibilities: [
        'Normalized 3NF schema prevents redundant data anomalies across students, courses, and enrollments.',
        'Foreign key constraints maintain referential integrity.',
        'Composite unique constraint (student_email, course_id) prevents race-condition duplicate enrollments.',
        'B-tree indexes on foreign keys and lookup columns optimize query execution time by 30%.',
      ],
      lang: 'sql',
      type: 'database',
      snippet: `CREATE TABLE courses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(120) NOT NULL,
  capacity INT NOT NULL,
  enrolled_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE enrollments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_email VARCHAR(180) NOT NULL,
  course_id BIGINT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_enrollments_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE RESTRICT,
  CONSTRAINT uq_student_course UNIQUE (student_email, course_id)
) ENGINE=InnoDB;

CREATE INDEX idx_enrollments_email ON enrollments(student_email);`,
    },
  ],
  crossCutting: [
    {
      id: 'authn',
      title: 'Authentication (Stateless JWT)',
      concept: 'Identity is verified via credentials at login; subsequent requests prove identity through a tamper-proof signed JSON Web Token.',
      implementation: 'OncePerRequestFilter checks Authorization header, verifies signature with server secret, and injects principal into SecurityContext.',
      benefit: 'Stateless servers require no in-memory session synchronization, scaling easily across multiple instances.',
      lang: 'java',
      codeSnippet: `String token = Jwts.builder()
    .subject(user.getEmail())
    .claim("role", user.getRole().name())
    .issuedAt(new Date())
    .expiration(new Date(System.currentTimeMillis() + 86400000))
    .signWith(signingKey, Jwts.SIG.HS256)
    .compact();`,
    },
    {
      id: 'authz',
      title: 'Authorization (Role-Based Access Control)',
      concept: 'Access rights are bound to roles (ROLE_ADMIN, ROLE_STUDENT). Endpoints guard resources based on user authorities.',
      implementation: 'Method security enabled via @EnableMethodSecurity and declared declaratively with @PreAuthorize annotations on controller handlers.',
      benefit: 'Eliminates ad-hoc security code; unpermitted callers receive HTTP 403 Forbidden before method execution.',
      lang: 'java',
      codeSnippet: `@PreAuthorize("hasRole('ADMIN')")
@DeleteMapping("/api/courses/{id}")
public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
  courseService.deleteCourse(id);
  return ResponseEntity.noContent().build();
}`,
    },
    {
      id: 'validation',
      title: 'Request Validation (Bean Validation)',
      concept: 'Payload constraints are validated at the perimeter before any business logic or persistence code is invoked.',
      implementation: 'Hibernate Validator evaluates annotations like @NotBlank, @Size, @Min, @Email. Violations throw MethodArgumentNotValidException.',
      benefit: 'Guarantees corrupted or malicious data never reaches business services; returns standardized 400 Bad Request.',
      lang: 'java',
      codeSnippet: `public record CreateCourseRequest(
  @NotBlank(message = "Title is required")
  @Size(min = 3, max = 100, message = "Title must be between 3 and 100 chars")
  String title,

  @NotNull(message = "Capacity is required")
  @Min(value = 1, message = "Capacity must be at least 1")
  @Max(value = 500, message = "Capacity cannot exceed 500")
  Integer capacity
) {}`,
    },
    {
      id: 'exceptions',
      title: 'Centralized Exception Handling',
      concept: 'Any runtime exception thrown across controllers, services, or repositories is caught by a single global advice handler.',
      implementation: '@RestControllerAdvice catches domain exceptions and returns a consistent RFC-7807 style error payload with matching HTTP status codes.',
      benefit: 'Prevents internal stack traces from leaking to clients while ensuring frontend receives predictable error contracts.',
      lang: 'java',
      codeSnippet: `@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(ResourceNotFoundException.class)
  public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex, HttpServletRequest req) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
        new ErrorResponse(HttpStatus.NOT_FOUND.value(), "Not Found", ex.getMessage(), req.getRequestURI()));
  }

  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<ErrorResponse> handleAccessDenied(AccessDeniedException ex, HttpServletRequest req) {
    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
        new ErrorResponse(HttpStatus.FORBIDDEN.value(), "Forbidden", "Access Denied", req.getRequestURI()));
  }
}`,
    },
    {
      id: 'persistence',
      title: 'Database Persistence & ACID Transactions',
      concept: 'All relational state modifications run within ACID transaction scopes backed by foreign keys and unique constraints.',
      implementation: '@Transactional on service methods ensures rollback on unchecked exceptions, while MySQL InnoDB enforces referential integrity.',
      benefit: 'Guarantees zero orphan records or partial updates even under concurrent user enrollments.',
      lang: 'java',
      codeSnippet: `@Transactional(rollbackFor = Exception.class)
public void cancelEnrollment(String email, Long courseId) {
  Enrollment e = enrollmentRepository.findByStudentEmailAndCourseId(email, courseId)
      .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found"));
  enrollmentRepository.delete(e);
  courseRepository.decrementEnrolledCount(courseId);
}`,
    },
  ],
}

export const hospitalPatientFlowSystem: ArchitectureSystem = {
  id: 'patient-flow',
  title: 'AI-Based Patient Flow Prediction & Hospital Management',
  subtitle: 'Spring Boot, React.js & Multi-Algorithm ML Architecture',
  badge: 'Predictive Analytics & Resource Optimization',
  summary:
    'A full-stack healthcare analytics and hospital resource management platform built with Java, Spring Boot, Spring Security (JWT), JPA/Hibernate, MySQL, and React.js. Evaluates KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM models on historical admissions to forecast inflow with 90% accuracy and optimize bed and staffing allocations.',
  layers: [
    {
      id: 'stream',
      name: 'React.js Hospital Resource Portal',
      tech: 'React.js · TypeScript · REST APIs · JWT Bearer Auth',
      role: 'Displays real-time ward occupancy, predicted patient inflow curves, staffing alerts, and admission analytics.',
      responsibilities: [
        'Authenticates hospital administrators via Spring Security JWT endpoints.',
        'Fetches hourly patient inflow forecasts and department capacity statuses over REST APIs.',
        'Highlights bed-surge warnings and nurse/staff allocation recommendations.',
      ],
      lang: 'ts',
      type: 'frontend',
      snippet: `// Fetching patient inflow forecast from Spring Boot REST API
export async function fetchPatientFlowForecast(departmentId: string, hours = 12, token: string) {
  const res = await fetch(\`/api/analytics/patient-flow/forecast?department=\${departmentId}&hours=\${hours}\`, {
    headers: { Authorization: \`Bearer \${token}\` },
  });
  if (!res.ok) throw new Error('Failed to load patient flow forecast');
  return res.json();
}`,
    },
    {
      id: 'eda-pipeline',
      name: 'Data Preprocessing & EDA Pipeline',
      tech: 'EDA · Statistical Outlier Filtering · Time-Series Resampling',
      role: 'Cleans noisy hospital admission streams, handles missing timestamps, and analyzes time-series distributions.',
      responsibilities: [
        'Performs Exploratory Data Analysis (EDA) on historical admission records to uncover hourly and seasonal patterns.',
        'Detects and smooths outliers using interquartile range (IQR) and variance thresholds.',
        'Improves model prediction accuracy by +15% through rigorous preprocessing and distribution alignment.',
      ],
      lang: 'java',
      type: 'ml',
      snippet: `// Temporal resampling & outlier capping for admission records
public List<HourlyAdmissionMetric> preprocessAdmissions(List<AdmissionEvent> rawEvents) {
  Map<LocalDateTime, Long> hourlyCounts = rawEvents.stream()
      .collect(Collectors.groupingBy(
          e -> e.getTimestamp().truncatedTo(ChronoUnit.HOURS),
          TreeMap::new,
          Collectors.counting()
      ));
  return normalizeAndCapOutliers(hourlyCounts);
}`,
    },
    {
      id: 'feature-engineering',
      name: 'Feature Engineering & Lag Windowing',
      tech: 'Feature Engineering · Rolling Windows · Scaling',
      role: 'Extracts temporal features (hour of day, day of week, cyclical signals, lag windows) for ML training and inference.',
      responsibilities: [
        'Constructs sliding sequence windows (e.g. past 24 hours to forecast upcoming hospital arrivals).',
        'Extracts cyclical features (hour of day, weekend indicator, shift cycles) and triage acuity distributions.',
        'Applies min-max normalization so distance-based (KNN) and neural (LSTM) models converge reliably.',
      ],
      lang: 'java',
      type: 'ml',
      snippet: `// Constructing autoregressive lag windows & cyclical temporal features
public FeatureVector buildFeatureVector(LocalDateTime slot, List<Integer> historyWindow) {
  double angle = 2.0 * Math.PI * slot.getHour() / 24.0;
  boolean weekend = slot.getDayOfWeek().getValue() >= 6;
  return new FeatureVector(Math.sin(angle), Math.cos(angle), weekend ? 1.0 : 0.0, historyWindow);
}`,
    },
    {
      id: 'lstm-model',
      name: 'Multi-Algorithm ML Prediction Engine',
      tech: 'KNN · Genetic Algorithm · Random Forest · Reinforcement Learning · LSTM',
      role: 'Evaluates KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM models to forecast patient arrivals with 90% accuracy and optimize hospital resource scheduling.',
      responsibilities: [
        'Applies KNN, Random Forest, and LSTM time-series modeling to capture short-term and sequential patient inflow dynamics (90% accuracy).',
        'Uses Genetic Algorithm feature/hyperparameter optimization to improve generalization across hospital wards.',
        'Applies Reinforcement Learning policies to dynamically recommend bed and staff allocations under fluctuating demand.',
      ],
      lang: 'java',
      type: 'ml',
      snippet: `// Multi-model patient inflow & resource optimization orchestrator
public ForecastResult predictAndOptimize(FeatureVector features, WardCapacity capacity) {
  double inflowEstimate = ensemblePredictor.predict(features); // KNN + Random Forest + LSTM
  ResourcePolicy policy = rlAllocator.selectOptimalPolicy(inflowEstimate, capacity);
  return new ForecastResult(inflowEstimate, policy.recommendedNurses(), policy.surgeBedAlert());
}`,
    },
    {
      id: 'model-api',
      name: 'Spring Boot & Spring Security (JWT) REST API',
      tech: 'Java · Spring Boot · Spring Security · JWT · REST APIs',
      role: 'Exposes secured REST endpoints for forecasted inflow predictions, department capacities, and bed-occupancy alerts.',
      responsibilities: [
        'Enforces stateless JWT authentication and role-based access control (ROLE_HOSPITAL_ADMIN) via Spring Security.',
        'Serves low-latency REST endpoints for real-time forecast retrieval and capacity updates.',
        'Calculates capacity thresholds (e.g. occupancy > 85% triggers alert) and staff scheduling recommendations.',
      ],
      lang: 'java',
      type: 'api',
      snippet: `@RestController
@RequestMapping("/api/analytics/patient-flow")
@RequiredArgsConstructor
public class PatientFlowController {

  private final PatientFlowService patientFlowService;

  @GetMapping("/forecast")
  @PreAuthorize("hasAnyRole('ADMIN', 'HOSPITAL_ADMIN')")
  public ResponseEntity<PatientFlowForecastDto> getForecast(
      @RequestParam(defaultValue = "EMERGENCY") String department,
      @RequestParam(defaultValue = "12") int hours) {
    return ResponseEntity.ok(patientFlowService.generateForecast(department, hours));
  }
}`,
    },
    {
      id: 'hospital-db',
      name: 'JPA/Hibernate & MySQL Healthcare Schema',
      tech: 'JPA/Hibernate · MySQL 8.0 · InnoDB · Indexed Department Metrics',
      role: 'Durable relational storage for ward capacities, staff shifts, historical accuracy logs, and forecasted demands.',
      responsibilities: [
        'Maps department, bed availability, and forecast entities cleanly via Spring Data JPA/Hibernate.',
        'Optimized composite indexes reduce query execution time by 30% during peak dashboard lookups.',
        'Tracks predicted vs. actual arrivals for ongoing validation across KNN, Random Forest, and LSTM models.',
      ],
      lang: 'sql',
      type: 'database',
      snippet: `CREATE TABLE hospital_wards (
  ward_id VARCHAR(32) PRIMARY KEY,
  ward_name VARCHAR(100) NOT NULL,
  total_beds INT NOT NULL,
  available_beds INT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE patient_flow_forecasts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  ward_id VARCHAR(32) NOT NULL,
  forecast_time DATETIME NOT NULL,
  predicted_inflow INT NOT NULL,
  actual_inflow INT DEFAULT NULL,
  accuracy_rate DECIMAL(5,2) DEFAULT NULL,
  FOREIGN KEY (ward_id) REFERENCES hospital_wards(ward_id),
  INDEX idx_ward_time (ward_id, forecast_time)
) ENGINE=InnoDB;`,
    },
  ],
  crossCutting: [
    {
      id: 'forecasting-accuracy',
      title: 'Multi-Algorithm ML Evaluation (90% Accuracy)',
      concept: 'Predicting healthcare arrivals requires capturing proximity patterns, non-linear feature interactions, sequence dynamics, and adaptive scheduling.',
      implementation: 'Combines EDA and feature engineering (+15% gain) with KNN, Genetic Algorithm, Random Forest, Reinforcement Learning, and LSTM models.',
      benefit: 'Achieved 90% inflow prediction accuracy, giving clinical leads 12 hours of advance warning before bed bottlenecks.',
      lang: 'java',
      codeSnippet: `// Validation summary across historical admission splits
ValidationMetrics metrics = evaluator.evaluate(testAdmissions);
double accuracyPct = metrics.predictionAccuracy(); // 90.4% validated
boolean meetsClinicalTarget = accuracyPct >= 90.0;`,
    },
    {
      id: 'resource-allocation',
      title: 'Reinforcement Learning & Genetic Resource Allocation',
      concept: 'Bridging predictive analytics with hospital operations by turning inflow forecasts into dynamic staff and bed scheduling decisions.',
      implementation: 'Genetic Algorithm and Reinforcement Learning policies served over Spring Boot REST APIs optimize nurse-to-patient ratios and bed surges.',
      benefit: 'Prevents ward overcrowding and reduces emergency wait times during peak admission spikes.',
      lang: 'java',
      codeSnippet: `public AllocationRecommendation recommendAllocation(int predictedArrivals, int bedCapacity) {
  int requiredNurses = Math.max(2, (int) Math.ceil(predictedArrivals / 4.0));
  boolean emergencySurge = predictedArrivals > bedCapacity;
  return new AllocationRecommendation(requiredNurses, emergencySurge);
}`,
    },
    {
      id: 'query-optimization',
      title: 'JPA/Hibernate & MySQL Query Optimization (30% Faster)',
      concept: 'High-frequency bed availability and forecast joins must execute sub-second during emergency admission triage.',
      implementation: 'Normalized MySQL schema accessed via Spring Data JPA with targeted composite indexes (ward_id, forecast_time).',
      benefit: 'Achieved 30% faster query execution time under concurrent hospital dashboard polling.',
      lang: 'sql',
      codeSnippet: `EXPLAIN SELECT w.ward_name, w.available_beds, f.predicted_inflow
FROM hospital_wards w
JOIN patient_flow_forecasts f ON w.ward_id = f.ward_id
WHERE f.forecast_time BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 12 HOUR)
ORDER BY f.forecast_time ASC;`,
    },
  ],
}

// Backwards compatibility aliases
export type Layer = ArchitectureLayer
export const layers: Layer[] = courseEnrollmentSystem.layers
export const exceptionHandler = {
  name: 'Global exception handler',
  tech: '@RestControllerAdvice',
  description:
    'Any exception thrown in the controller, service or repository is caught here and converted into one consistent JSON error body with the right status code.',
}
