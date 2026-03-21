// ─────────────────────────────────────────────────────────────
// VECTRA DUMMY DATA — used when VITE_MOCK=true
// ─────────────────────────────────────────────────────────────

export const MOCK_USER = {
  id: 'mock-user-001',
  email: 'demo@vectra.app',
  role: 'student',
  profile: {
    id: 'mock-user-001',
    display_name: 'Demo Student',
    email: 'demo@vectra.app',
    profile_picture: null,
    university_id: 'oau',
    faculty_id: 'fac-science',
    department_id: 'dept-cs',
    current_level: '300',
    role: 'student',
    onboarding_completed: true,
    account_status: 'active',
    created_at: '2026-01-01T00:00:00Z',
  },
};

export const MOCK_ADMIN = {
  id: 'mock-admin-001',
  email: 'admin@vectra.app',
  role: 'admin',
  profile: {
    id: 'mock-admin-001',
    display_name: 'Admin User',
    email: 'admin@vectra.app',
    profile_picture: null,
    university_id: 'oau',
    faculty_id: null,
    department_id: null,
    current_level: null,
    role: 'admin',
    onboarding_completed: true,
    account_status: 'active',
    created_at: '2026-01-01T00:00:00Z',
  },
};

export const MOCK_UNIVERSITIES = [
  { id: 'oau', name: 'Obafemi Awolowo University', short_name: 'OAU', location: 'Ile-Ife, Osun State' },
  { id: 'unilag', name: 'University of Lagos', short_name: 'UNILAG', location: 'Lagos, Lagos State' },
  { id: 'ui', name: 'University of Ibadan', short_name: 'UI', location: 'Ibadan, Oyo State' },
  { id: 'abu', name: 'Ahmadu Bello University', short_name: 'ABU', location: 'Zaria, Kaduna State' },
  { id: 'unn', name: 'University of Nigeria Nsukka', short_name: 'UNN', location: 'Nsukka, Enugu State' },
];

export const MOCK_FACULTIES = {
  oau: [
    { id: 'fac-science', university_id: 'oau', name: 'Faculty of Science' },
    { id: 'fac-tech', university_id: 'oau', name: 'Faculty of Technology' },
    { id: 'fac-edm', university_id: 'oau', name: 'Faculty of Environmental Design & Management' },
    { id: 'fac-arts', university_id: 'oau', name: 'Faculty of Arts' },
    { id: 'fac-law', university_id: 'oau', name: 'Faculty of Law' },
  ],
  unilag: [
    { id: 'fac-unilag-science', university_id: 'unilag', name: 'Faculty of Science' },
    { id: 'fac-unilag-eng', university_id: 'unilag', name: 'Faculty of Engineering' },
    { id: 'fac-unilag-arts', university_id: 'unilag', name: 'Faculty of Arts' },
  ],
  ui: [
    { id: 'fac-ui-science', university_id: 'ui', name: 'Faculty of Science' },
    { id: 'fac-ui-arts', university_id: 'ui', name: 'Faculty of Arts' },
  ],
};

export const MOCK_DEPARTMENTS = {
  'fac-science': [
    { id: 'dept-cs', faculty_id: 'fac-science', name: 'Computer Science' },
    { id: 'dept-math', faculty_id: 'fac-science', name: 'Mathematics' },
    { id: 'dept-physics', faculty_id: 'fac-science', name: 'Physics' },
    { id: 'dept-chem', faculty_id: 'fac-science', name: 'Chemistry' },
    { id: 'dept-bio', faculty_id: 'fac-science', name: 'Zoology' },
    { id: 'dept-micro', faculty_id: 'fac-science', name: 'Microbiology' },
    { id: 'dept-bio2', faculty_id: 'fac-science', name: 'Botany' },
    { id: 'dept-bio3', faculty_id: 'fac-science', name: 'Biochemistry' },
    { id: 'dept-geo', faculty_id: 'fac-science', name: 'Geology' },
    { id: 'dept-stat', faculty_id: 'fac-science', name: 'Statistics' },
  ],
  'fac-tech': [
    { id: 'dept-cpe', faculty_id: 'fac-tech', name: 'Computer Engineering' },
    { id: 'dept-eee', faculty_id: 'fac-tech', name: 'Electrical & Electronic Engineering' },
    { id: 'dept-cve', faculty_id: 'fac-tech', name: 'Civil Engineering' },
    { id: 'dept-mee', faculty_id: 'fac-tech', name: 'Mechanical Engineering' },
    { id: 'dept-che', faculty_id: 'fac-tech', name: 'Chemical Engineering' },
    { id: 'dept-food', faculty_id: 'fac-tech', name: 'Food Technology' },
  ],
  'fac-edm': [
    { id: 'dept-arch', faculty_id: 'fac-edm', name: 'Architecture' },
    { id: 'dept-build', faculty_id: 'fac-edm', name: 'Building Technology' },
    { id: 'dept-qty', faculty_id: 'fac-edm', name: 'Quantity Surveying' },
    { id: 'dept-estate', faculty_id: 'fac-edm', name: 'Estate Management' },
    { id: 'dept-urban', faculty_id: 'fac-edm', name: 'Urban & Regional Planning' },
  ],
};

export const MOCK_COURSES = {
  'dept-cs': [
    { id: 'csc101', code: 'CSC 101', name: 'Introduction to Computer Science', level: '100', semester: 'first', department_id: 'dept-cs' },
    { id: 'csc102', code: 'CSC 102', name: 'Introduction to Programming', level: '100', semester: 'second', department_id: 'dept-cs' },
    { id: 'csc201', code: 'CSC 201', name: 'Data Structures & Algorithms', level: '200', semester: 'first', department_id: 'dept-cs' },
    { id: 'csc202', code: 'CSC 202', name: 'Computer Organization', level: '200', semester: 'second', department_id: 'dept-cs' },
    { id: 'csc301', code: 'CSC 301', name: 'Operating Systems', level: '300', semester: 'first', department_id: 'dept-cs' },
    { id: 'csc302', code: 'CSC 302', name: 'Database Management Systems', level: '300', semester: 'second', department_id: 'dept-cs' },
    { id: 'csc303', code: 'CSC 303', name: 'Computer Networks', level: '300', semester: 'first', department_id: 'dept-cs' },
    { id: 'csc401', code: 'CSC 401', name: 'Artificial Intelligence', level: '400', semester: 'first', department_id: 'dept-cs' },
    { id: 'csc402', code: 'CSC 402', name: 'Software Engineering', level: '400', semester: 'second', department_id: 'dept-cs' },
  ],
  'dept-eee': [
    { id: 'eee201', code: 'EEE 201', name: 'Circuit Theory', level: '200', semester: 'first', department_id: 'dept-eee' },
    { id: 'eee301', code: 'EEE 301', name: 'Signals & Systems', level: '300', semester: 'first', department_id: 'dept-eee' },
    { id: 'eee302', code: 'EEE 302', name: 'Digital Electronics', level: '300', semester: 'second', department_id: 'dept-eee' },
    { id: 'eee401', code: 'EEE 401', name: 'Power Systems', level: '400', semester: 'first', department_id: 'dept-eee' },
  ],
  'dept-arch': [
    { id: 'arc101', code: 'ARC 101', name: 'Introduction to Architecture', level: '100', semester: 'first', department_id: 'dept-arch' },
    { id: 'arc201', code: 'ARC 201', name: 'Architectural Design I', level: '200', semester: 'first', department_id: 'dept-arch' },
    { id: 'arc301', code: 'ARC 301', name: 'Building Technology', level: '300', semester: 'first', department_id: 'dept-arch' },
    { id: 'arc401', code: 'ARC 401', name: 'Urban Design', level: '400', semester: 'first', department_id: 'dept-arch' },
  ],
};

export const MOCK_QUESTIONS = [
  {
    id: 'q001', course_code: 'CSC 301', course_name: 'Operating Systems',
    academic_session: '2024/2025', semester: 'First', question_type: 'Exam',
    status: 'approved', title: 'Operating Systems 2024/2025',
    question_text: '1. (a) Explain the concept of virtual memory and describe how it is implemented using paging. (b) What is thrashing? How can it be avoided?\n\n2. Discuss the differences between preemptive and non-preemptive scheduling. Give examples of algorithms in each category.\n\n3. (a) What is a deadlock? State the four necessary conditions for deadlock to occur. (b) Describe the Banker\'s algorithm for deadlock avoidance.\n\n4. Compare and contrast Internal and External fragmentation. How does compaction help address external fragmentation?\n\n5. Explain the concept of semaphores and show how they can be used to solve the Producer-Consumer problem.',
    file_url: null, created_at: '2026-01-15T10:00:00Z', uploaded_by: 'Admin',
  },
  {
    id: 'q002', course_code: 'CSC 302', course_name: 'Database Management Systems',
    academic_session: '2024/2025', semester: 'Second', question_type: 'Exam',
    status: 'approved', title: 'DBMS 2024/2025',
    question_text: '1. Explain the three levels of database abstraction and describe the role of each level.\n\n2. (a) Define normalization. Explain 1NF, 2NF, and 3NF with examples. (b) What is BCNF? When is it applied?\n\n3. Write SQL queries to: (a) Find all students who scored above 70 in CSC301 (b) List the top 5 courses by enrollment (c) Find students who have not taken any exam.\n\n4. Discuss transaction management in databases. What are the ACID properties?\n\n5. Compare B-tree and B+ tree indexing. When would you prefer one over the other?',
    file_url: null, created_at: '2026-01-20T10:00:00Z', uploaded_by: 'Admin',
  },
  {
    id: 'q003', course_code: 'CSC 201', course_name: 'Data Structures & Algorithms',
    academic_session: '2023/2024', semester: 'First', question_type: 'Exam',
    status: 'approved', title: 'DSA 2023/2024',
    question_text: '1. (a) Define a stack and explain its operations with their time complexities. (b) Implement a stack using an array in pseudocode.\n\n2. Explain Dijkstra\'s shortest path algorithm. Trace the algorithm on a given weighted graph.\n\n3. Compare linear search and binary search. What are the time complexities of each?\n\n4. (a) What is a Binary Search Tree (BST)? (b) Write pseudocode for insertion and deletion in a BST.\n\n5. Explain quicksort and mergesort. Which is preferred in practice and why?',
    file_url: null, created_at: '2025-06-10T10:00:00Z', uploaded_by: 'Admin',
  },
  {
    id: 'q004', course_code: 'EEE 301', course_name: 'Signals & Systems',
    academic_session: '2024/2025', semester: 'First', question_type: 'Exam',
    status: 'approved', title: 'Signals & Systems 2024/2025',
    question_text: '1. Define a signal and a system. Classify signals as continuous/discrete, periodic/aperiodic, and energy/power signals.\n\n2. Derive the convolution integral and explain its significance in linear systems analysis.\n\n3. Find the Fourier Transform of the rectangular pulse and sketch its spectrum.\n\n4. Explain the sampling theorem. What is aliasing and how can it be prevented?\n\n5. Determine the Z-transform of x[n] = (0.5)^n u[n] and find its ROC.',
    file_url: null, created_at: '2026-01-18T10:00:00Z', uploaded_by: 'Admin',
  },
  {
    id: 'q005', course_code: 'ARC 201', course_name: 'Architectural Design I',
    academic_session: '2024/2025', semester: 'First', question_type: 'Test',
    status: 'approved', title: 'Arch Design Test 2024/2025',
    question_text: '1. Discuss the principles of design as applied to architectural space planning.\n\n2. Explain the role of natural light in architectural design. How should a designer consider daylighting in a residential building?\n\n3. Draw a functional floor plan for a 3-bedroom bungalow with a living room, kitchen, bathroom, and porch. Label all spaces.\n\n4. Define the terms: fenestration, ingress, egress, and setback as used in architecture.\n\n5. What factors influence the choice of building materials in tropical climates like Nigeria?',
    file_url: null, created_at: '2026-02-01T10:00:00Z', uploaded_by: 'Admin',
  },
];

export const MOCK_LECTURES = [
  {
    id: 'lec001', title: 'Operating Systems - Process Management',
    course_code: 'CSC 301', status: 'processed',
    transcript: 'Today we are going to discuss process management in operating systems. A process is a program in execution. Each process has its own address space, stack, heap, and code segment...\n\nProcess states include: New, Ready, Running, Waiting, and Terminated. The process control block (PCB) stores all information about a process including the process ID, process state, program counter, CPU registers, CPU scheduling information, memory management information, accounting information, and I/O status information.\n\nContext switching occurs when the CPU switches from one process to another. During a context switch, the OS saves the state of the current process and loads the saved state for the new process...',
    pdf_url: null, audio_url: null,
    created_at: '2026-03-01T08:00:00Z', updated_at: '2026-03-01T09:30:00Z',
  },
  {
    id: 'lec002', title: 'DBMS - Normalization',
    course_code: 'CSC 302', status: 'processed',
    transcript: 'In this lecture we will cover database normalization. Normalization is the process of organizing a relational database to reduce data redundancy and improve data integrity...\n\nFirst Normal Form (1NF): A table is in 1NF if all columns contain atomic values and each row is unique.\n\nSecond Normal Form (2NF): A table is in 2NF if it is in 1NF and every non-key attribute is fully functionally dependent on the primary key...\n\nThird Normal Form (3NF): A table is in 3NF if it is in 2NF and there are no transitive dependencies.',
    pdf_url: null, audio_url: null,
    created_at: '2026-03-05T10:00:00Z', updated_at: '2026-03-05T11:00:00Z',
  },
  {
    id: 'lec003', title: 'Signals - Fourier Transform',
    course_code: 'EEE 301', status: 'pending',
    transcript: null, pdf_url: null, audio_url: null,
    created_at: '2026-03-10T14:00:00Z', updated_at: '2026-03-10T14:00:00Z',
  },
];

export const MOCK_GROUPS = [
  {
    id: 'grp001', name: 'CSC 300L Study Gang', description: 'For all 300 level CS students',
    invite_code: 'CSC300', member_count: 12, created_by: 'mock-user-001',
    created_at: '2026-02-10T10:00:00Z',
  },
  {
    id: 'grp002', name: 'EEE Exam Prep 2026', description: 'Preparing for end of semester exams',
    invite_code: 'EEE2026', member_count: 8, created_by: 'mock-user-001',
    created_at: '2026-02-15T10:00:00Z',
  },
];

export const MOCK_MESSAGES = {
  grp001: [
    { id: 'm001', group_id: 'grp001', user_id: 'mock-user-002', sender_name: 'Tunde Adeyemi', content: 'Has anyone solved the OS assignment question 3?', created_at: '2026-03-14T09:00:00Z' },
    { id: 'm002', group_id: 'grp001', user_id: 'mock-user-001', sender_name: 'Demo Student', content: 'Yes! The trick is to use the Banker\'s algorithm. Check the lecture notes.', created_at: '2026-03-14T09:05:00Z' },
    { id: 'm003', group_id: 'grp001', user_id: 'mock-user-003', sender_name: 'Amaka Obi', content: 'Thanks! Does anyone have the 2023 past question for CSC301?', created_at: '2026-03-14T09:10:00Z' },
    { id: 'm004', group_id: 'grp001', user_id: 'mock-user-001', sender_name: 'Demo Student', content: 'I\'ll share it now.', created_at: '2026-03-14T09:12:00Z' },
  ],
  grp002: [
    { id: 'm005', group_id: 'grp002', user_id: 'mock-user-004', sender_name: 'Emeka Nwosu', content: 'EEE 401 exam is in 2 weeks. Let\'s start from power systems.', created_at: '2026-03-13T14:00:00Z' },
    { id: 'm006', group_id: 'grp002', user_id: 'mock-user-001', sender_name: 'Demo Student', content: 'Agreed. I\'ll create a study schedule.', created_at: '2026-03-13T14:05:00Z' },
  ],
};

export const MOCK_SHARES = {
  myShares: [
    { id: 'sh001', code: 'OSN2025', resource_type: 'question', resource_title: 'Operating Systems Exam 2024/2025', current_uses: 5, max_uses: 20, is_active: true, expires_at: '2026-06-01T00:00:00Z', created_at: '2026-03-01T00:00:00Z' },
    { id: 'sh002', code: 'DBNORM', resource_type: 'lecture', resource_title: 'DBMS - Normalization', current_uses: 3, max_uses: 10, is_active: true, expires_at: null, created_at: '2026-03-05T00:00:00Z' },
    { id: 'sh003', code: 'DSA2024', resource_type: 'question', resource_title: 'DSA Exam 2023/2024', current_uses: 10, max_uses: 10, is_active: false, expires_at: null, created_at: '2026-02-20T00:00:00Z' },
  ],
  sharedWithMe: [
    { id: 'sr001', code: 'EEE2025', resource_type: 'question', resource_title: 'Signals & Systems 2024/2025', redeemed_at: '2026-03-10T00:00:00Z', shared_by: 'Emeka Nwosu' },
  ],
};

export const MOCK_UPLOADS = [
  { id: 'up001', title: 'CSC 301 Exam 2024', upload_type: 'past_question', course_code: 'CSC 301', status: 'approved', created_at: '2026-02-01T00:00:00Z', file_url: null },
  { id: 'up002', title: 'Operating Systems Textbook', upload_type: 'textbook', course_code: 'CSC 301', status: 'pending', created_at: '2026-03-10T00:00:00Z', file_url: null },
  { id: 'up003', title: 'DSA Exam 2023', upload_type: 'past_question', course_code: 'CSC 201', status: 'rejected', rejection_reason: 'Poor image quality, please re-scan.', created_at: '2026-01-20T00:00:00Z', file_url: null },
];

export const MOCK_ADMIN_STATS = {
  totalUsers: 248,
  totalQuestions: 1042,
  pendingQuestions: 7,
  pendingUploads: 3,
  totalLectures: 89,
  totalGroups: 34,
};

export const MOCK_ADMIN_USERS = [
  { id: 'u001', display_name: 'Adigun Oreoluwa', email: 'adisoreoluwa@gmail.com', role: 'admin', account_status: 'active', created_at: '2026-02-04T00:00:00Z', university_id: 'oau' },
  { id: 'u002', display_name: 'Tunde Adeyemi', email: 'tunde@oauife.edu.ng', role: 'student', account_status: 'active', created_at: '2026-02-10T00:00:00Z', university_id: 'oau' },
  { id: 'u003', display_name: 'Amaka Obi', email: 'amaka@oauife.edu.ng', role: 'student', account_status: 'active', created_at: '2026-02-12T00:00:00Z', university_id: 'oau' },
  { id: 'u004', display_name: 'Emeka Nwosu', email: 'emeka@unn.edu.ng', role: 'student', account_status: 'suspended', created_at: '2026-02-15T00:00:00Z', university_id: 'unn' },
  { id: 'u005', display_name: 'Fatima Bello', email: 'fatima@abu.edu.ng', role: 'student', account_status: 'active', created_at: '2026-02-18T00:00:00Z', university_id: 'abu' },
];

export const MOCK_ACTIVITY_LOGS = [
  { id: 'al001', action: 'user_signup', description: 'New user registered: tunde@oauife.edu.ng', created_at: '2026-03-14T08:00:00Z' },
  { id: 'al002', action: 'question_approved', description: 'Question "CSC 301 Exam 2024" approved', created_at: '2026-03-14T09:00:00Z' },
  { id: 'al003', action: 'upload_rejected', description: 'Upload "DSA Exam 2023" rejected - poor image quality', created_at: '2026-03-13T14:00:00Z' },
  { id: 'al004', action: 'user_suspended', description: 'User emeka@unn.edu.ng suspended', created_at: '2026-03-12T11:00:00Z' },
  { id: 'al005', action: 'lecture_processed', description: 'Lecture "OS Process Management" transcription completed', created_at: '2026-03-11T10:00:00Z' },
];

export const MOCK_PENDING_QUESTIONS = [
  { id: 'pq001', course_code: 'CSC 401', question_type: 'Exam', academic_session: '2024/2025', status: 'pending', question_text: 'Explain the A* search algorithm...', uploaded_by: 'Tunde Adeyemi', created_at: '2026-03-14T07:00:00Z' },
  { id: 'pq002', course_code: 'EEE 401', question_type: 'Test', academic_session: '2024/2025', status: 'pending', question_text: 'Derive the power flow equations...', uploaded_by: 'Emeka Nwosu', created_at: '2026-03-13T12:00:00Z' },
];

export const MOCK_PENDING_UPLOADS = [
  { id: 'pu001', title: 'Operating Systems Textbook', upload_type: 'textbook', course_code: 'CSC 301', status: 'pending', file_url: 'https://example.com/file.pdf', uploaded_by: 'Amaka Obi', created_at: '2026-03-10T00:00:00Z' },
  { id: 'pu002', title: 'ARC 201 Notes', upload_type: 'past_question', course_code: 'ARC 201', status: 'pending', file_url: null, uploaded_by: 'Fatima Bello', created_at: '2026-03-12T00:00:00Z' },
];

// Delay helper to simulate network
export const delay = (ms = 300) => new Promise(r => setTimeout(r, ms));

// ── Analytics ─────────────────────────────────────────────────────────────────
export const MOCK_ANALYTICS = {
  overview: {
    total_users: 1247, active_today: 89, active_this_week: 412,
    total_questions: 834, total_lectures: 291, total_uploads: 156,
    avg_session_minutes: 18, questions_viewed_today: 1823,
  },
  dau_trend: [
    { label: 'Mon', value: 65 }, { label: 'Tue', value: 82 }, { label: 'Wed', value: 94 },
    { label: 'Thu', value: 71 }, { label: 'Fri', value: 88 }, { label: 'Sat', value: 45 }, { label: 'Sun', value: 38 },
  ],
  mau_trend: [
    { label: 'Sep', value: 320 }, { label: 'Oct', value: 485 }, { label: 'Nov', value: 612 },
    { label: 'Dec', value: 440 }, { label: 'Jan', value: 780 }, { label: 'Feb', value: 950 }, { label: 'Mar', value: 1247 },
  ],
  feature_usage: [
    { feature: 'Past Questions', count: 4820, pct: 76 },
    { feature: 'Lectures', count: 2340, pct: 52 },
    { feature: 'AI Chat', count: 1890, pct: 42 },
    { feature: 'Browse', count: 1640, pct: 38 },
    { feature: 'Study Groups', count: 980, pct: 22 },
    { feature: 'Sharing', count: 720, pct: 16 },
    { feature: 'Uploads', count: 430, pct: 10 },
  ],
  top_courses: [
    { code: 'CSC301', name: 'Operating Systems', views: 612, questions: 47 },
    { code: 'EEE301', name: 'Circuit Theory', views: 538, questions: 39 },
    { code: 'ARC201', name: 'Design Studio II', views: 421, questions: 28 },
    { code: 'CSC201', name: 'Data Structures', views: 398, questions: 52 },
    { code: 'PHY101', name: 'Mechanics', views: 371, questions: 34 },
  ],
  top_universities: [
    { name: 'OAU', users: 892, pct: 72 },
    { name: 'UNILAG', users: 187, pct: 15 },
    { name: 'UI', users: 98, pct: 8 },
    { name: 'Others', users: 70, pct: 5 },
  ],
  retention: { day1: 68, day7: 45, day14: 32, day30: 24 },
  signups_this_week: [
    { day: 'Mon', value: 12 }, { day: 'Tue', value: 18 }, { day: 'Wed', value: 24 },
    { day: 'Thu', value: 9 }, { day: 'Fri', value: 21 }, { day: 'Sat', value: 7 }, { day: 'Sun', value: 5 },
  ],
};

export const MOCK_STUDY_STREAK = {
  current_streak: 14, longest_streak: 21, total_study_days: 47,
  weekly_goal: 5, this_week_days: 4, xp_points: 2340, level: 8,
  level_name: 'Scholar', next_level_name: 'Expert', xp_to_next_level: 660,
  badges: [
    { id: 'b1', name: 'First Step', icon: 'award', description: 'Studied for the first time', earned: true, earned_at: '2025-01-05' },
    { id: 'b2', name: '7-Day Streak', icon: 'zap', description: 'Maintained a 7-day streak', earned: true, earned_at: '2025-01-20' },
    { id: 'b3', name: 'Night Owl', icon: 'moon', description: 'Studied after midnight 5 times', earned: true, earned_at: '2025-02-01' },
    { id: 'b4', name: 'Speed Reader', icon: 'book-open', description: 'Read 10 questions in under 5 minutes', earned: true, earned_at: '2025-02-10' },
    { id: 'b5', name: 'Group Leader', icon: 'users', description: 'Created your first study group', earned: true, earned_at: '2025-02-15' },
    { id: 'b6', name: '21-Day Streak', icon: 'star', description: 'Maintained a 21-day streak', earned: true, earned_at: '2025-03-01' },
    { id: 'b7', name: 'Question Master', icon: 'help-circle', description: 'Viewed 100 past questions', earned: false, earned_at: null },
    { id: 'b8', name: 'Lecture Pro', icon: 'mic', description: 'Recorded 20 lectures', earned: false, earned_at: null },
  ],
  heatmap: Array.from({ length: 35 }, (_, i) => ({
    day: i,
    date: new Date(Date.now() - (34 - i) * 86400000).toISOString().split('T')[0],
    intensity: [0,0,1,2,1,0,3,2,1,0,1,3,2,0,1,2,3,1,0,2,3,2,1,3,2,0,3,2,1,2,3,2,3,3,2][i],
  })),
  leaderboard: [
    { rank: 1, name: 'Chukwuemeka O.', department: 'Computer Science', streak: 45, xp: 5200, is_you: false },
    { rank: 2, name: 'Amara B.', department: 'Electrical Eng.', streak: 38, xp: 4800, is_you: false },
    { rank: 3, name: 'Tunde F.', department: 'Civil Engineering', streak: 32, xp: 4100, is_you: false },
    { rank: 4, name: 'Ngozi A.', department: 'Computer Science', streak: 28, xp: 3700, is_you: false },
    { rank: 5, name: 'Babatunde L.', department: 'Architecture', streak: 22, xp: 3200, is_you: false },
    { rank: 6, name: 'Ifeoma O.', department: 'Biochemistry', streak: 19, xp: 2800, is_you: false },
    { rank: 7, name: 'Emeka C.', department: 'Physics', streak: 16, xp: 2500, is_you: false },
    { rank: 8, name: 'You', department: 'Computer Science', streak: 14, xp: 2340, is_you: true },
    { rank: 9, name: 'Sola A.', department: 'Mathematics', streak: 12, xp: 2100, is_you: false },
    { rank: 10, name: 'Kemi D.', department: 'Chemistry', streak: 11, xp: 1950, is_you: false },
  ],
};

export const MOCK_BOOKMARKS = [
  { id: 'bm1', type: 'question', title: 'Operating Systems — 2023 Final Exam', subtitle: 'CSC301 · 2023/2024 · Section A & B', note: 'Focus on Part B questions', bookmarked_at: '2025-03-10T08:30:00Z', resource_id: 'q1' },
  { id: 'bm2', type: 'question', title: 'Circuit Theory — 2022 Final Exam', subtitle: 'EEE301 · 2022/2023', note: null, bookmarked_at: '2025-03-08T14:20:00Z', resource_id: 'q2' },
  { id: 'bm3', type: 'lecture', title: 'Memory Management Deep Dive', subtitle: 'CSC301 · 45 min · Transcribed', note: 'Very detailed lecture, review before exam', bookmarked_at: '2025-03-05T10:15:00Z', resource_id: 'lec1' },
  { id: 'bm4', type: 'question', title: 'Data Structures — 2024 Exam', subtitle: 'CSC201 · 2023/2024', note: null, bookmarked_at: '2025-03-03T16:45:00Z', resource_id: 'q3' },
  { id: 'bm5', type: 'lecture', title: 'Thevenin & Norton Theorems', subtitle: 'EEE301 · 32 min · Transcribed', note: 'Has worked examples, very helpful', bookmarked_at: '2025-02-28T09:00:00Z', resource_id: 'lec3' },
];

export const MOCK_DOWNLOADS = [
  { id: 'dl1', type: 'question_pdf', title: 'CSC301 — 2023 Final Exam', subtitle: 'Past Question', size_mb: 1.2, downloaded_at: '2025-03-12T10:30:00Z', course_code: 'CSC301' },
  { id: 'dl2', type: 'lecture_pdf', title: 'Memory Management Notes', subtitle: 'AI-Generated PDF · CSC301', size_mb: 0.8, downloaded_at: '2025-03-10T15:20:00Z', course_code: 'CSC301' },
  { id: 'dl3', type: 'question_pdf', title: 'EEE301 — 2022 Final Exam', subtitle: 'Past Question', size_mb: 2.1, downloaded_at: '2025-03-08T09:45:00Z', course_code: 'EEE301' },
  { id: 'dl4', type: 'textbook_pdf', title: 'Modern Operating Systems', subtitle: 'Textbook · Tanenbaum', size_mb: 18.4, downloaded_at: '2025-03-05T20:10:00Z', course_code: 'CSC301' },
  { id: 'dl5', type: 'lecture_pdf', title: 'Scheduling Algorithms Notes', subtitle: 'AI-Generated PDF · CSC301', size_mb: 0.6, downloaded_at: '2025-03-01T12:00:00Z', course_code: 'CSC301' },
];

export const MOCK_DOWNLOAD_STATS = {
  total_files: 5, total_size_mb: 23.1, storage_limit_mb: 500,
};

// ── Repeated Questions ────────────────────────────────────────────────────────
export const DUMMY_REPEATED_QUESTIONS = {
  'CSC301': [
    {
      id: 'rq1', topic: 'Process Scheduling Algorithms', appearances: 8,
      years: ['2017','2018','2019','2020','2021','2022','2023','2024'],
      sample: 'Explain the differences between Round Robin and Shortest Job First scheduling algorithms with examples.',
      tags: ['OS', 'Scheduling', 'CPU'],
    },
    {
      id: 'rq2', topic: 'Memory Management & Virtual Memory', appearances: 7,
      years: ['2018','2019','2020','2021','2022','2023','2024'],
      sample: 'Describe the concept of paging and segmentation in memory management.',
      tags: ['OS', 'Memory', 'Paging'],
    },
    {
      id: 'rq3', topic: 'Deadlock Detection & Prevention', appearances: 6,
      years: ['2019','2020','2021','2022','2023','2024'],
      sample: "Using the Banker's Algorithm, determine if a safe state exists for the given resource allocation.",
      tags: ['OS', 'Deadlock', 'Banker'],
    },
    {
      id: 'rq4', topic: 'File System Structure', appearances: 5,
      years: ['2018','2020','2021','2023','2024'],
      sample: 'Compare and contrast FAT32 and NTFS file systems.',
      tags: ['OS', 'File System'],
    },
    {
      id: 'rq5', topic: 'Semaphores & Mutual Exclusion', appearances: 5,
      years: ['2019','2020','2021','2022','2024'],
      sample: 'Implement the producer-consumer problem using semaphores.',
      tags: ['OS', 'Concurrency', 'Semaphores'],
    },
  ],
  'EEE301': [
    {
      id: 'rq6', topic: 'Thevenin & Norton Theorems', appearances: 9,
      years: ['2016','2017','2018','2019','2020','2021','2022','2023','2024'],
      sample: 'Find the Thevenin equivalent circuit for the given network.',
      tags: ['Circuit', 'Theorems'],
    },
    {
      id: 'rq7', topic: 'AC Circuit Analysis', appearances: 7,
      years: ['2018','2019','2020','2021','2022','2023','2024'],
      sample: 'For the given AC circuit, calculate the impedance, current, and power factor.',
      tags: ['AC', 'Impedance', 'Power'],
    },
  ],
};
