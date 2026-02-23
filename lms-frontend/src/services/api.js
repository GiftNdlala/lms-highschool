// Minimal API client using fetch with demo mode support
import { getMockData, mockAuth } from './mockDataService';

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api';

// Check if we're in demo mode
const isDemoMode = () => {
  return localStorage.getItem('demoMode') === 'true';
};

export async function apiFetch(path, { method = 'GET', headers = {}, body, authTokenProvider } = {}) {
  // If in demo mode, return mock data
  if (isDemoMode()) {
    // Simulate network delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const mockData = getMockData(path);
    if (mockData !== null) {
      return mockData;
    }
    
    // For POST/PUT/DELETE operations in demo mode, return success
    if (method !== 'GET') {
      return { success: true, message: 'Demo mode: Operation simulated successfully' };
    }
  }

  // Production API logic
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  const token = typeof authTokenProvider === 'function' ? authTokenProvider() : null;
    if (token) {
    finalHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json().catch(() => null) : await response.text();

  if (!response.ok) {
    const error = new Error('API Error');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export { API_BASE };


// Module Management Functions
export const getModules = async () => {
  try {
    const response = await apiFetch('/courses/modules/');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getModuleById = async (moduleId) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const createModule = async (moduleData) => {
  try {
    const response = await apiFetch('/courses/modules/', { method: 'POST', body: moduleData });
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateModule = async (moduleId, moduleData) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/`, { method: 'PUT', body: moduleData });
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteModule = async (moduleId) => {
  try {
    await apiFetch(`/courses/modules/${moduleId}/`, { method: 'DELETE' });
  } catch (error) {
    throw error;
  }
};

export const getModuleStudents = async (moduleId) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/students/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateModuleStudents = async (moduleId, studentIds) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/students/`, { method: 'PUT', body: { student_ids: studentIds } });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getModuleContent = async (moduleId) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/content/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateModuleContent = async (moduleId, contentData) => {
  try {
    const response = await apiFetch(`/courses/modules/${moduleId}/content/`, { method: 'PUT', body: contentData });
    return response;
  } catch (error) {
    throw error;
  }
};

// Quiz Management Functions
export const quizzes = {
  // Instructor endpoints
  getModuleQuizzes: async (moduleId) => {
    try {
      const response = await apiFetch(`/modules/modules/${moduleId}/quizzes/`);
      return response;
    } catch (error) {
      console.error('Error fetching module quizzes:', error);
      throw error;
    }
  },

  createQuiz: async (moduleId, quizData) => {
    try {
      const response = await apiFetch(`/modules/modules/${moduleId}/quizzes/create/`, { method: 'POST', body: quizData });
      return response;
    } catch (error) {
      console.error('Error creating quiz:', error);
      throw error;
    }
  },

  addQuizQuestion: async (quizId, questionData) => {
    try {
      const response = await apiFetch(`/modules/quizzes/${quizId}/questions/`, { method: 'POST', body: questionData });
      return response;
    } catch (error) {
      console.error('Error adding quiz question:', error);
      throw error;
    }
  },

  publishQuiz: async (quizId) => {
    try {
      const response = await apiFetch(`/modules/quizzes/${quizId}/publish/`, { method: 'POST' });
      return response;
    } catch (error) {
      console.error('Error publishing quiz:', error);
      throw error;
    }
  },

  // Student endpoints
  getStudentQuizzes: async (moduleId) => {
    try {
      const response = await apiFetch(`/modules/student/modules/${moduleId}/quizzes/`);
      return response;
    } catch (error) {
      console.error('Error fetching student quizzes:', error);
      throw error;
    }
  },

  startQuizAttempt: async (quizId) => {
    try {
      const response = await apiFetch(`/modules/quizzes/${quizId}/attempt/`, { method: 'POST' });
      return response;
    } catch (error) {
      console.error('Error starting quiz attempt:', error);
      throw error;
    }
  },

  submitQuizAttempt: async (attemptId, answers) => {
    try {
      const response = await apiFetch(`/modules/quiz-attempts/${attemptId}/submit/`, { method: 'POST', body: { answers } });
      return response;
    } catch (error) {
      console.error('Error submitting quiz attempt:', error);
      throw error;
    }
  },

  getQuizQuestions: async (quizId) => {
    try {
      const response = await apiFetch(`/modules/quizzes/${quizId}/get-questions/`);
      return response;
    } catch (error) {
      console.error('Error getting quiz questions:', error);
      throw error;
    }
  }
};

// Export API objects
export const auth = {
  login: async (credentials) => {
    try {
      // Check if we're in demo mode
      if (localStorage.getItem('demoMode') === 'true') {
        const mockResponse = mockAuth.login(credentials);
        
        // Store mock tokens and user data
        localStorage.setItem('access_token', mockResponse.access);
        localStorage.setItem('refresh_token', mockResponse.refresh);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
        localStorage.setItem('role_data', JSON.stringify(mockResponse.role_data));
        
        return mockResponse;
      }

      // Production login logic
      const response = await apiFetch('/accounts/login/', { method: 'POST', body: credentials });
      const { access, refresh, user, role_data } = response;
      
      // Store tokens and user data
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('role_data', JSON.stringify(role_data));
      
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    localStorage.removeItem('role_data');
    window.location.href = '/login';
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    const roleDataStr = localStorage.getItem('role_data');
    if (!userStr || !roleDataStr) return null;
    
    return {
      user: JSON.parse(userStr),
      roleData: JSON.parse(roleDataStr)
    };
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
    }
};

export const instructor = {
  addStudent: (data) => apiFetch('/accounts/instructors/add_student/', { method: 'POST', body: data }),
  getProfile: () => apiFetch('/accounts/instructors/profile/'),
  getStudents: () => apiFetch('/accounts/instructors/students/'),
  deleteStudent: (studentId) => apiFetch(`/accounts/instructors/students/${studentId}/`, { method: 'DELETE' }),
  getModules: () => apiFetch('/modules/instructor/modules/'),
  getModule: (id) => apiFetch(`/modules/instructor/modules/${id}/`),
  createModule: (data) => apiFetch('/modules/instructor/modules/', { method: 'POST', body: data }),
  updateModule: (id, data) => apiFetch(`/modules/instructor/modules/${id}/`, { method: 'PUT', body: data }),
  deleteModule: (id) => apiFetch(`/modules/instructor/modules/${id}/`, { method: 'DELETE' }),
  getModuleContent: (moduleId) => apiFetch(`/modules/instructor/modules/${moduleId}/content/`),
  addModuleContent: (moduleId, data) => apiFetch(`/modules/instructor/modules/${moduleId}/content/`, { method: 'POST', body: data }),
  updateModuleContent: (moduleId, contentId, data) => 
    apiFetch(`/modules/instructor/modules/${moduleId}/content/${contentId}/`, { method: 'PUT', body: data }),
  deleteModuleContent: (moduleId, contentId) => 
    apiFetch(`/modules/instructor/modules/${moduleId}/content/${contentId}/`, { method: 'DELETE' }),
};

export const courses = {
  list: () => apiFetch('/courses/'),
  getEnrolledCourses: () => apiFetch('/courses/enrolled/'),
  getCourse: (id) => apiFetch(`/courses/${id}/`),
  enroll: (courseId) => apiFetch(`/courses/${courseId}/enroll/`, { method: 'POST' }),
  unenroll: (courseId) => apiFetch(`/courses/${courseId}/unenroll/`, { method: 'POST' }),
  getModules: (courseId) => apiFetch(`/courses/${courseId}/modules/`),
  getModule: (courseId, moduleId) => apiFetch(`/courses/${courseId}/modules/${moduleId}/`),
  completeModule: (courseId, moduleId) => apiFetch(`/courses/${courseId}/modules/${moduleId}/complete/`, { method: 'POST' }),
  getProgress: (courseId) => apiFetch(`/courses/${courseId}/progress/`),
};

export const assignments = {
  list: (courseId) => apiFetch(`/courses/${courseId}/assignments/`),
  get: (courseId, assignmentId) => apiFetch(`/courses/${courseId}/assignments/${assignmentId}/`),
  submit: (courseId, assignmentId, data) => 
    apiFetch(`/courses/${courseId}/assignments/${assignmentId}/submit/`, { method: 'POST', body: data }),
  getSubmissions: (courseId, assignmentId) => 
    apiFetch(`/courses/${courseId}/assignments/${assignmentId}/submissions/`),
};

export const grades = {
  getCourseGrades: (courseId) => apiFetch(`/courses/${courseId}/grades/`),
  getAssignmentGrade: (courseId, assignmentId) => 
    apiFetch(`/courses/${courseId}/assignments/${assignmentId}/grade/`),
  getAllGrades: () => apiFetch('/grades/'),
};

// Default export for backward compatibility
export default apiFetch; 