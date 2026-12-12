export const departments = [
  {
    id: 'placement-training',
    department: 'Department 1',
    title: 'Placement Training',
    tagline: 'Master aptitude, reasoning, and company-specific assessment patterns.',
    description: 'Aptitude, reasoning, company-specific tests.',
    overview:
      'Designed specifically for students and fresh graduates aiming to clear initial screening rounds with confidence. This track builds speed, accuracy, and pattern recognition across quantitative, logical, and verbal assessments used by leading IT and consulting recruiters.',
    duration: '8 Weeks',
    mode: 'Live Online',
    idealFor: 'Pre-final & Final Year Students, Freshers',
    // Paste the Department 1 Google Form URL below when ready
    formUrl: '',
    iconKey: 'graduation',
    iconColorClass: 'text-emerald-600',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    iconBg: 'bg-emerald-50 text-emerald-600',
    glowColor: 'hover:border-emerald-300 hover:shadow-emerald-500/10',
    modules: [
      {
        title: 'Quantitative Aptitude',
        details: 'Number systems, percentages, ratios, profit & loss, time & work, speed-distance, and probability shortcuts.'
      },
      {
        title: 'Logical & Analytical Reasoning',
        details: 'Seating arrangements, puzzles, blood relations, syllogisms, data sufficiency, and visual pattern decoding.'
      },
      {
        title: 'Verbal Ability & Reading Comprehension',
        details: 'Grammar precision, error spotting, para-jumbles, vocabulary building, and timed reading comprehension.'
      },
      {
        title: 'Company-Specific Mock Tests',
        details: 'Simulated test series modeled on Cognizant, Virtusa, TCS, Infosys, and fintech assessment portals.'
      }
    ],
    outcomes: [
      'Solve timed aptitude sections 2x faster with structured shortcuts',
      'Weekly proctored mock tests with performance analytics',
      'Personalized weak-area drills before campus placement drives'
    ]
  },
  {
    id: 'technical-training',
    department: 'Department 2',
    title: 'Technical Training',
    tagline: 'Build job-ready engineering depth across coding, databases, AI/ML, and web.',
    description: 'Python, Java, SQL, AI/ML, Data Science, Web Development.',
    overview:
      'Bridge the gap between classroom theory and production engineering. Our hands-on technical curriculum covers core programming languages, database querying, full-stack web development, and modern AI/ML workflows through real-world mini-projects.',
    duration: '12 Weeks',
    mode: 'Live Online',
    idealFor: 'CS/IT & Non-IT Graduates, Aspiring Developers & Analysts',
    // Paste the Department 2 Google Form URL below when ready
    formUrl: '',
    iconKey: 'code',
    iconColorClass: 'text-blue-600',
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
    iconBg: 'bg-blue-50 text-blue-600',
    glowColor: 'hover:border-blue-300 hover:shadow-blue-500/10',
    modules: [
      {
        title: 'Python & Java Programming',
        details: 'Core syntax, object-oriented programming (OOP), collections, exception handling, and coding problem solving.'
      },
      {
        title: 'SQL & Relational Databases',
        details: 'Schema design, joins, subqueries, window functions, normalization, and query optimization.'
      },
      {
        title: 'Full-Stack Web Development',
        details: 'Responsive UI with HTML, CSS, JavaScript, React fundamentals, REST APIs, and project deployment.'
      },
      {
        title: 'Data Science & AI/ML Foundations',
        details: 'Data cleaning, exploratory analysis, supervised/unsupervised ML models, and practical capstone case studies.'
      }
    ],
    outcomes: [
      'Portfolio-ready GitHub projects across Web, SQL, and Python/ML',
      'Clean code habits and debugging confidence for technical rounds',
      'End-to-end project explanation practice for recruiter panels'
    ]
  },
  {
    id: 'career-development',
    department: 'Department 3',
    title: 'Career Development',
    tagline: 'Craft an unforgettable professional brand, resume, and corporate presence.',
    description: 'Resume, interviews, communication, LinkedIn and personality development.',
    overview:
      'Strong technical skills need strong positioning. This program transforms how recruiters perceive you—from writing ATS-friendly resumes and optimizing your LinkedIn profile to communicating with executive clarity and confidence.',
    duration: '6 Weeks',
    mode: 'Live Online',
    idealFor: 'Fresh Graduates & Early-Career Professionals',
    // Paste the Department 3 Google Form URL below when ready
    formUrl: '',
    iconKey: 'briefcase',
    iconColorClass: 'text-purple-600',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
    iconBg: 'bg-purple-50 text-purple-600',
    glowColor: 'hover:border-purple-300 hover:shadow-purple-500/10',
    modules: [
      {
        title: 'ATS-Optimized Resume Building',
        details: 'Structuring achievements, action verbs, project impact metrics, and tailoring resumes to job descriptions.'
      },
      {
        title: 'LinkedIn & Personal Branding',
        details: 'Headline optimization, recruiter keyword positioning, portfolio showcases, and professional networking outreach.'
      },
      {
        title: 'Corporate Communication Skills',
        details: 'Articulate speaking, active listening, professional email writing, and confident presentation skills.'
      },
      {
        title: 'Personality Development & Etiquette',
        details: 'Body language, growth mindset, time management, and transitioning smoothly into corporate culture.'
      }
    ],
    outcomes: [
      '1-on-1 reviewed, recruiter-ready resume and LinkedIn profile',
      'Clearer, more persuasive storytelling about your background',
      'Stronger confidence in workplace and networking interactions'
    ]
  },
  {
    id: 'interview-preparation',
    department: 'Department 4',
    title: 'Interview Preparation Courses',
    tagline: 'Ace HR rounds, technical panels, group discussions, and realistic mocks.',
    description: 'HR interviews, technical interviews, GD, and mock interviews.',
    overview:
      'Turn interview anxiety into structured confidence. You will practice realistic HR, behavioral, group discussion, and technical interview simulations with actionable feedback so you walk into every hiring round fully prepared.',
    duration: '6 Weeks',
    mode: 'Live Online',
    idealFor: 'Shortlisted Candidates & Active Job Seekers',
    // Paste the Department 4 Google Form URL below when ready
    formUrl: '',
    iconKey: 'comments',
    iconColorClass: 'text-amber-600',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    iconBg: 'bg-amber-50 text-amber-600',
    glowColor: 'hover:border-amber-300 hover:shadow-amber-500/10',
    modules: [
      {
        title: 'Technical Interview Deep-Dives',
        details: 'Live problem-solving communication, core CS/domain Q&A, and defending architecture & project choices.'
      },
      {
        title: 'HR & Behavioral Mastery',
        details: 'STAR framework storytelling, handling tricky situational questions, career gap explanations, and culture fit.'
      },
      {
        title: 'Group Discussion (GD) Clinics',
        details: 'Topic structuring, initiating or summarizing discussions respectfully, and standing out in group rounds.'
      },
      {
        title: 'Full-Length Mock Interviews',
        details: 'Scored interview simulations mirroring enterprise hiring rubrics with line-by-line improvement feedback.'
      }
    ],
    outcomes: [
      'Eliminate hesitation with multiple realistic mock interview rounds',
      'Structured answers ready for common and unexpected HR questions',
      'Actionable scorecard highlighting strengths and quick wins'
    ]
  }
];
