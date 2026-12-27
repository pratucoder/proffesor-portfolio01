import {
  AppointmentTab,
  ArchivePlate,
  CoreCourse,
  FacultyHonor,
  FacultyProfile,
  MentoringSlot,
} from '../types/faculty';

export const FACULTY_PROFILE: FacultyProfile = {
  name: 'Meera Kulkarni',
  fullTitle: 'Prof. Meera Kulkarni',
  role: 'Associate Professor · DYPCOEI, Varale',
  department: 'Department of Computer & Data Engineering',
  institution: 'Dr. D. Y. Patil College of Engineering and Innovation',
  shortInstitution: 'DYPCOEI · Varale',
  campusLocation: 'Varale, Talegaon Dabhade, Pune',
  office: 'Academic Block C · Cabin 314, DYPCOEI, Varale',
  cabinShort: 'Cabin C-314',
  email: 'm.kulkarni@dypcoei.edu.in',
  portraitUrl: '/src/assets/images/meera_portrait_1798354631765.jpg',
  portraitAlt:
    'Portrait of Prof. Meera Kulkarni, Associate Professor of Computer and Data Engineering at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune',
  headline: 'Guided inquiry, structured systems, and enduring craft.',
  bio: 'Faculty educator at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune, dedicated to foundational algorithms, relational systems, and patient mentorship that turns dense computer science into lasting fluency.',
  metrics: [
    { label: 'Years Teaching', numeric: 12, suffix: '' },
    { label: 'Core Courses', numeric: 4, suffix: '' },
    { label: 'Faculty Honors', numeric: 16, suffix: '+' },
    { label: 'Avg. Pass Rate', numeric: 97.8, suffix: '%', decimals: 1 },
  ],
};

export const MARQUEE_ITEMS = [
  'dypcoei · varale',
  'computer engineering',
  'data structures & algorithms',
  'swayam elite gold',
  'applied machine learning',
  '97.8% avg. pass rate',
];

export const APPOINTMENT_TABS: AppointmentTab[] = [
  {
    id: 'role',
    label: 'Current Role',
    heading: 'Associate Professor & Curriculum Coordinator',
    summary:
      'Serving full-time at Dr. D. Y. Patil College of Engineering and Innovation, Varale—overseeing core undergraduate systems coursework, lab rigor, and cohort-level academic mentoring.',
    details: [
      { label: 'Institution', value: 'DYPCOEI, Varale, Pune' },
      { label: 'Designation', value: 'Associate Professor' },
      { label: 'Additional Charge', value: 'Second-Year Curriculum Lead' },
      { label: 'Faculty Cabin', value: 'Academic Block C · 314' },
    ],
  },
  {
    id: 'duties',
    label: 'Academic Duties',
    heading: 'Pedagogy Standards & Cohort Guidance',
    summary:
      'Prioritizing chalkboard derivations, structured code walkthroughs, and transparent rubric feedback so every student builds reasoning stamina ahead of exams and interviews.',
    details: [
      { label: 'Teaching Focus', value: 'Algorithms & Data Systems' },
      { label: 'Mentoring Load', value: 'Faculty Advisor (55 Students/Yr)' },
      { label: 'Lab Assessment', value: 'Weekly Code-Review Clinics' },
      { label: 'Exam Prep', value: 'Past-Paper & Proof Workshops' },
    ],
  },
  {
    id: 'department',
    label: 'Department',
    heading: 'Computer & Data Engineering · DYPCOEI',
    summary:
      'Anchored in a collaborative teaching department uniting discrete mathematics, software architecture, and practical machine intelligence across four undergraduate years.',
    details: [
      { label: 'Curriculum Track', value: 'SPPU Affiliated Engineering' },
      { label: 'Campus', value: 'Varale · Pune District' },
      { label: 'Cohort Pass Rate', value: '97.8% Across Core Labs' },
      { label: 'Student Feedback', value: '4.9 / 5.0 Teaching Rating' },
    ],
  },
];

export const CORE_COURSES: CoreCourse[] = [
  {
    id: 'dsa',
    code: 'CS-201',
    name: 'Data Structures & Algorithms',
    semester: 'Third Semester · Core',
    clarityPercent: 97,
    passRate: '99.1%',
    batchesTaught: 16,
    toneHz: 261.63,
    highlightMetric: '4 consecutive 99%+ pass batches',
    approach:
      'Teaches trees, graphs, and dynamic programming through clean chalk invariants before writing a single line of code, eliminating guesswork under exam pressure.',
    focusAreas: ['Balanced Trees & Heaps', 'Graph Traversal & Shortest Paths', 'Dynamic Programming'],
  },
  {
    id: 'dbms',
    code: 'CS-304',
    name: 'Database Management Systems',
    semester: 'Fifth Semester · Core',
    clarityPercent: 95,
    passRate: '98.2%',
    batchesTaught: 12,
    toneHz: 329.63,
    highlightMetric: '4.9 / 5.0 lab clarity score',
    approach:
      'Walks students from relational algebra and schema normalization straight into indexing internals, transaction isolation, and real-world query plans.',
    focusAreas: ['Normalization & Relational Design', 'B+ Trees & Query Plans', 'Transactions & ACID'],
  },
  {
    id: 'ml',
    code: 'AI-312',
    name: 'Applied Machine Learning',
    semester: 'Sixth Semester · Elective',
    clarityPercent: 94,
    passRate: '96.9%',
    batchesTaught: 8,
    toneHz: 392.0,
    highlightMetric: 'Top 2% national course score',
    approach:
      'Demystifies regression, regularization, and evaluation metrics with pencil-and-paper intuition first, followed by reproducible Python lab notebooks.',
    focusAreas: ['Linear Models & Regularization', 'Ensemble Trees & Bias-Variance', 'Evaluation & Calibration'],
  },
  {
    id: 'os',
    code: 'IT-208',
    name: 'Operating Systems',
    semester: 'Fourth Semester · Core',
    clarityPercent: 96,
    passRate: '97.1%',
    batchesTaught: 11,
    toneHz: 440.0,
    highlightMetric: '380+ capstone lab completions',
    approach:
      'Turns process scheduling, deadlocks, and virtual memory paging into crisp timeline sketches and small systems simulations built from scratch.',
    focusAreas: ['Scheduling & Concurrency', 'Deadlock Avoidance', 'Paging & File Systems'],
  },
];

export const ARCHIVE_PLATES: ArchivePlate[] = [
  {
    id: 'seminar-hall',
    title: 'Morning Theory Seminar Hall',
    courseTag: 'CS-201 · Algorithms',
    year: '2026',
    location: 'Block C Auditorium · DYPCOEI',
    caption:
      'Quiet morning lecture environment where graph traversals, recurrence trees, and proof sketches are drawn cleanly across the wide glass board.',
    imageUrl: '/src/assets/images/studio_seminar_hall_1798354631935.jpg',
    imageAlt:
      'Sunlit university engineering seminar hall with pale oak seating and graph diagrams on a frosted glass board',
    featured: true,
  },
  {
    id: 'chalk-proofs',
    title: 'Chalkboard Invariants & Trees',
    courseTag: 'CS-201 · Proofs',
    year: '2025',
    location: 'Room C-204 · DYPCOEI',
    caption:
      'Close-up study from an algorithm analysis session illustrating binary tree partitions, matrix transforms, and asymptotic curves.',
    imageUrl: '/src/assets/images/whiteboard_algorithms_session_1798354633310.jpg',
    imageAlt:
      'Matte slate chalkboard with neat white chalk diagrams of binary trees, matrices, and calculus curves',
  },
  {
    id: 'systems-lab',
    title: 'Systems & Graph Lab Bench',
    courseTag: 'CS-304 · DBMS Lab',
    year: '2025',
    location: 'Computing Lab 3 · DYPCOEI',
    caption:
      'Faculty preparation desk featuring network topology visualizations, annotated reference texts, and handwritten lecture outlines.',
    imageUrl: '/src/assets/images/systems_computing_lab_1798354630144.jpg',
    imageAlt:
      'Minimalist computing lab desk by a window with a monitor showing a network graph diagram and open textbook',
  },
  {
    id: 'journal-archive',
    title: 'Departmental Reference Stacks',
    courseTag: 'Archive · Reading Room',
    year: '2026',
    location: 'Central Engineering Library',
    caption:
      'Curated shelf of foundational computing monographs, bound conference volumes, and student-accessible reading lists.',
    imageUrl: '/src/assets/images/archival_research_library_1798354633750.jpg',
    imageAlt:
      'Quiet engineering library aisle with pale ash shelving, muted green bound journals, and a brass desk lamp',
  },
];

export const FACULTY_HONORS: FacultyHonor[] = [
  {
    id: 'best-mentor',
    index: '01',
    year: '2025',
    title: 'Best Faculty Mentor Award',
    category: 'Teaching Excellence',
    issuer: 'DYPCOEI Academic Senate',
    metricLabel: '4.9 / 5.0 Rating',
    summary:
      'Recognized across three consecutive graduating cohorts for patient advising, lucid blackboard teaching, and accessible weekly doubt clinics.',
    details: [
      { label: 'Awarded By', value: 'Dr. D. Y. Patil College of Engineering and Innovation' },
      { label: 'Anonymous Rating', value: '4.9 / 5.0 Student Feedback' },
      { label: 'Years Received', value: '2023, 2024 & 2025' },
      { label: 'Distinction', value: 'Senate Citation & Teaching Medal' },
    ],
    icon: 'award',
  },
  {
    id: 'swayam-gold',
    index: '02',
    year: '2024',
    title: 'SWAYAM Elite + Gold',
    category: 'Faculty Certification',
    issuer: 'National Board · NPTEL',
    metricLabel: 'Top 1% Nationwide',
    summary:
      'Completed national faculty development tracks in algorithmic design and outcome-based computing education with Elite Gold distinction.',
    details: [
      { label: 'Certification Band', value: 'Elite + Gold Medal' },
      { label: 'Assessment Score', value: '95 / 100 National Rank' },
      { label: 'Subject Track', value: 'Design & Analysis of Algorithms' },
      { label: 'Accredited Hours', value: '48 FDP Training Hours' },
    ],
    icon: 'badge',
  },
  {
    id: 'aicte-fellow',
    index: '03',
    year: '2022',
    title: 'Pedagogy Innovation Fellow',
    category: 'Curriculum Grant',
    issuer: 'Regional Engineering Council',
    metricLabel: '12+ Lab Modules',
    summary:
      'Selected to author open-access lab workbooks and visual debugging rubrics adopted across six undergraduate computing departments.',
    details: [
      { label: 'Program', value: 'Undergraduate Teaching Fellowship' },
      { label: 'Deliverable', value: '12 Visual Lab Guides & Rubrics' },
      { label: 'Adoption Reach', value: '6 Partner Engineering Campuses' },
      { label: 'License', value: 'Open Academic Share' },
    ],
    icon: 'book',
  },
  {
    id: 'zero-backlog',
    index: '04',
    year: '2025',
    title: 'Distinction Cohort Citation',
    category: 'Classroom Outcome',
    issuer: 'Board of Studies, DYPCOEI',
    metricLabel: '99.1% Pass Rate',
    summary:
      'Commended for sustaining record first-attempt pass rates and over 58% distinction outcomes across four straight Data Structures batches.',
    details: [
      { label: 'Core Course', value: 'CS-201 Data Structures & Algorithms' },
      { label: 'Pass Rate', value: '99.1% First-Attempt Clears' },
      { label: 'Distinction Share', value: '58% Scored Above 75%' },
      { label: 'Students Guided', value: '440+ Undergraduate Learners' },
    ],
    icon: 'graduation',
  },
];

export const MENTORING_SLOTS: MentoringSlot[] = [
  {
    id: 'mon-1430',
    day: 'Monday',
    dateLabel: 'Jan 04',
    time: '2:30 PM – 3:00 PM',
    format: 'In-Person · Block C',
  },
  {
    id: 'tue-1600',
    day: 'Tuesday',
    dateLabel: 'Jan 05',
    time: '4:00 PM – 4:30 PM',
    format: 'Online Video',
  },
  {
    id: 'thu-1100',
    day: 'Thursday',
    dateLabel: 'Jan 07',
    time: '11:00 AM – 11:30 AM',
    format: 'In-Person · Block C',
  },
  {
    id: 'fri-1530',
    day: 'Friday',
    dateLabel: 'Jan 08',
    time: '3:30 PM – 4:00 PM',
    format: 'Online Video',
  },
];
