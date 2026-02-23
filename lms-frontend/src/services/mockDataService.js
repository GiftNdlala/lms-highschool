// Mock data for demo purposes - comprehensive LMS data
export const mockData = {
  // User authentication data
  users: {
    instructor: {
      id: 1,
      username: 'instructor@demo.com',
      email: 'instructor@demo.com',
      first_name: 'Dr. Sarah',
      last_name: 'Johnson',
      role: 'instructor',
      profile: {
        bio: 'Experienced mathematics educator with 10+ years of teaching experience',
        department: 'Mathematics',
        phone: '+1-555-0123'
      }
    },
    student: {
      id: 2,
      username: 'student@demo.com',
      email: 'student@demo.com',
      first_name: 'Alex',
      last_name: 'Chen',
      role: 'student',
      profile: {
        grade: '11th Grade',
        enrollment_date: '2024-09-01',
        phone: '+1-555-0456'
      }
    }
  },

  // Students data
  students: [
    {
      id: 1,
      user: { 
        id: 1, 
        first_name: 'Alex', 
        last_name: 'Chen',
        email: 'alex.chen@demo.com',
        username: 'alex.chen'
      },
      ewallet: { id: 1, balance: 150.00 },
      enrolled_modules: [1, 2, 3],
      completed_modules: [1],
      grade: '11th Grade'
    },
    {
      id: 2,
      user: { 
        id: 2, 
        first_name: 'Maya', 
        last_name: 'Patel',
        email: 'maya.patel@demo.com',
        username: 'maya.patel'
      },
      ewallet: { id: 2, balance: 275.50 },
      enrolled_modules: [1, 2, 4],
      completed_modules: [1, 2],
      grade: '11th Grade'
    },
    {
      id: 3,
      user: { 
        id: 3, 
        first_name: 'Jordan', 
        last_name: 'Williams',
        email: 'jordan.williams@demo.com',
        username: 'jordan.williams'
      },
      ewallet: { id: 3, balance: 89.25 },
      enrolled_modules: [1, 3],
      completed_modules: [],
      grade: '10th Grade'
    },
    {
      id: 4,
      user: { 
        id: 4, 
        first_name: 'Emma', 
        last_name: 'Rodriguez',
        email: 'emma.rodriguez@demo.com',
        username: 'emma.rodriguez'
      },
      ewallet: { id: 4, balance: 320.75 },
      enrolled_modules: [2, 3, 4],
      completed_modules: [2, 3],
      grade: '12th Grade'
    }
  ],

  // Modules data
  modules: [
    {
      id: 1,
      title: 'Introduction to Algebra',
      description: 'Fundamental concepts of algebraic expressions and equations',
      instructor: 'Dr. Sarah Johnson',
      duration: '8 weeks',
      difficulty: 'Beginner',
      students_count: 4,
      content_count: 12,
      status: 'active'
    },
    {
      id: 2,
      title: 'Advanced Calculus',
      description: 'Differential and integral calculus concepts',
      instructor: 'Dr. Sarah Johnson',
      duration: '12 weeks',
      difficulty: 'Advanced',
      students_count: 3,
      content_count: 18,
      status: 'active'
    },
    {
      id: 3,
      title: 'Geometry Fundamentals',
      description: 'Basic geometric concepts and proofs',
      instructor: 'Dr. Sarah Johnson',
      duration: '10 weeks',
      difficulty: 'Intermediate',
      students_count: 3,
      content_count: 15,
      status: 'active'
    },
    {
      id: 4,
      title: 'Statistics & Probability',
      description: 'Introduction to statistical analysis and probability theory',
      instructor: 'Dr. Sarah Johnson',
      duration: '9 weeks',
      difficulty: 'Intermediate',
      students_count: 2,
      content_count: 14,
      status: 'active'
    }
  ],

  // Module content
  moduleContent: {
    1: [
      { id: 1, title: 'Variables and Expressions', type: 'video', duration: '15 min', completed: true },
      { id: 2, title: 'Solving Linear Equations', type: 'reading', duration: '20 min', completed: true },
      { id: 3, title: 'Algebra Quiz 1', type: 'quiz', duration: '30 min', completed: false }
    ],
    2: [
      { id: 4, title: 'Limits and Continuity', type: 'video', duration: '25 min', completed: false },
      { id: 5, title: 'Derivatives', type: 'reading', duration: '30 min', completed: false },
      { id: 6, title: 'Calculus Quiz 1', type: 'quiz', duration: '45 min', completed: false }
    ]
  },

  // Assignments
  assignments: [
    {
      id: 1,
      title: 'Algebra Problem Set 1',
      description: 'Solve the following algebraic equations',
      due_date: '2024-12-15',
      module_id: 1,
      total_points: 100,
      submissions_count: 3
    },
    {
      id: 2,
      title: 'Calculus Derivatives Assignment',
      description: 'Find derivatives of given functions',
      due_date: '2024-12-20',
      module_id: 2,
      total_points: 150,
      submissions_count: 2
    }
  ],

  // Quizzes
  quizzes: [
    {
      id: 1,
      title: 'Algebra Fundamentals Quiz',
      module_id: 1,
      questions_count: 15,
      time_limit: 30,
      attempts_count: 4
    },
    {
      id: 2,
      title: 'Calculus Basics Quiz',
      module_id: 2,
      questions_count: 20,
      time_limit: 45,
      attempts_count: 2
    }
  ],

  // Notifications
  notifications: [
    {
      id: 1,
      title: 'New Assignment Posted',
      content: 'Algebra Problem Set 1 has been assigned. Due date: Dec 15, 2024',
      type: 'assignment',
      created_at: '2024-12-01T10:00:00Z',
      module: { id: 1, title: 'Introduction to Algebra' },
      read: false
    },
    {
      id: 2,
      title: 'Module Completion',
      content: 'Congratulations! You have completed Introduction to Algebra',
      type: 'achievement',
      created_at: '2024-11-28T14:30:00Z',
      module: { id: 1, title: 'Introduction to Algebra' },
      read: true
    },
    {
      id: 3,
      title: 'Quiz Reminder',
      content: 'Don\'t forget to complete the Algebra Quiz 1 by tomorrow',
      type: 'reminder',
      created_at: '2024-11-27T09:15:00Z',
      module: { id: 1, title: 'Introduction to Algebra' },
      read: false
    }
  ],

  // Dashboard statistics
  dashboardStats: {
    student: {
      enrolledCourses: 3,
      completedCourses: 1,
      upcomingAssignments: 2,
      pendingAssignments: 1,
      totalModules: 3,
      currentGrade: 'B+',
      totalPoints: 850
    },
    instructor: {
      totalStudents: 4,
      activeModules: 4,
      totalAssignments: 8,
      pendingGrading: 3,
      averageStudentGrade: 'B+',
      totalRevenue: 2400.00
    }
  },

  // Grades
  grades: [
    {
      id: 1,
      student_id: 1,
      module_id: 1,
      assignment_id: 1,
      score: 85,
      max_score: 100,
      grade: 'B',
      feedback: 'Good work on solving equations. Review quadratic formula.',
      submitted_at: '2024-11-25T16:00:00Z'
    },
    {
      id: 2,
      student_id: 2,
      module_id: 1,
      assignment_id: 1,
      score: 92,
      max_score: 100,
      grade: 'A-',
      feedback: 'Excellent work! Clear solutions and good explanations.',
      submitted_at: '2024-11-25T14:30:00Z'
    }
  ]
};

// Helper functions for mock data
export const getMockData = (endpoint, params = {}) => {
  switch (endpoint) {
    case '/students/':
      return mockData.students;
    
    case '/modules/':
      return mockData.modules;
    
    case '/dashboard/':
      return mockData.dashboardStats.student;
    
    case '/instructor/dashboard/':
      return mockData.dashboardStats.instructor;
    
    case '/notifications/':
      return mockData.notifications;
    
    case '/assignments/':
      return mockData.assignments;
    
    case '/quizzes/':
      return mockData.quizzes;
    
    case '/grades/':
      return mockData.grades;
    
    default:
      if (endpoint.includes('/modules/') && endpoint.includes('/content/')) {
        const moduleId = parseInt(endpoint.match(/\/modules\/(\d+)\/content/)[1]);
        return mockData.moduleContent[moduleId] || [];
      }
      return null;
  }
};

// Mock authentication
export const mockAuth = {
  login: (credentials) => {
    const { username, password } = credentials;
    
    if (username === 'instructor@demo.com' && password === 'demo123') {
      return {
        access: 'mock_instructor_token_12345',
        refresh: 'mock_refresh_token_12345',
        user: mockData.users.instructor,
        role_data: { role: 'instructor' }
      };
    }
    
    if (username === 'student@demo.com' && password === 'demo123') {
      return {
        access: 'mock_student_token_67890',
        refresh: 'mock_refresh_token_67890',
        user: mockData.users.student,
        role_data: { role: 'student' }
      };
    }
    
    throw new Error('Invalid credentials');
  }
};
