// Base API URL for the backend - using relative path for better mobile support
const API_BASE_URL = '/api';

// Generic API request function
export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API request failed with status ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  login: (credentials: { phone: string; password: string }) =>
    apiRequest<{ status: string; data: { user: { id: string; username: string; phone: string; coins: number }; message: string }; message: string }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify(credentials) }
    ),
    
  register: (credentials: { phone: string; username: string; password: string }) =>
    apiRequest<{ status: string; data: { user: { id: string; username: string; phone: string; coins: number }; message: string }; message: string }>(
      '/auth/register',
      { method: 'POST', body: JSON.stringify(credentials) }
    ),
  
  getProfile: (userId: string) =>
    apiRequest<{ status: string; data: any; message: string }>(`/auth/profile/${userId}`),
  
  updateProfile: (userId: string, profile: any) =>
    apiRequest<{ status: string; data: any; message: string }>(`/auth/profile/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),
};

// Courses API
export const coursesAPI = {
  getCourses: (filters?: { tab?: string; category?: string; search?: string }) => {
    const queryParams = new URLSearchParams();
    if (filters?.tab) queryParams.append('tab', filters.tab);
    if (filters?.category) queryParams.append('category', filters.category);
    if (filters?.search) queryParams.append('search', filters.search);
    return apiRequest<{ status: string; data: any[]; message: string }>(`/courses?${queryParams}`);
  },
  
  getFeaturedCourses: () =>
    apiRequest<{ status: string; data: any[]; message: string }>('/courses/featured'),
  
  getCourseById: (courseId: string) =>
    apiRequest<{ status: string; data: any; message: string }>(`/courses/${courseId}`),
  
  exchangeCourse: (userId: string, courseId: string) =>
    apiRequest<{ status: string; data: any; message: string }>('/courses/exchange', {
      method: 'POST',
      body: JSON.stringify({ userId, courseId }),
    }),
  
  getUserCourses: (userId: string) =>
    apiRequest<{ status: string; data: any[]; message: string }>(`/courses/user/${userId}`),
};

// Reports API
export const reportsAPI = {
  getLearningReport: (userId: string) =>
    apiRequest<{ status: string; data: any; message: string }>(`/reports/${userId}`),
  
  generateNewReport: (userId: string) =>
    apiRequest<{ status: string; data: any; message: string }>(`/reports/generate/${userId}`, {
      method: 'POST',
    }),
  
  getReportHistory: (userId: string) =>
    apiRequest<{ status: string; data: any[]; message: string }>(`/reports/history/${userId}`),
};

// Tasks API
export const tasksAPI = {
  getTasks: (userId: string) =>
    apiRequest<{ status: string; data: any[]; message: string }>(`/tasks/${userId}`),
  
  claimReward: (userId: string, taskId: string) =>
    apiRequest<{ status: string; data: any; message: string }>('/tasks/claim', {
      method: 'POST',
      body: JSON.stringify({ userId, taskId }),
    }),
  
  updateTaskStatus: (userId: string, taskId: string, isCompleted: boolean) =>
    apiRequest<{ status: string; data: any; message: string }>('/tasks/status', {
      method: 'PUT',
      body: JSON.stringify({ userId, taskId, isCompleted }),
    }),
};

// User API
export const userAPI = {
  getUserInfo: (userId: string) =>
    apiRequest<{ status: string; data: any; message: string }>(`/users/${userId}`),
  
  getUserCoins: (userId: string) =>
    apiRequest<{ status: string; data: { coins: number }; message: string }>(`/users/${userId}/coins`),
  
  getUserLearningRecords: (userId: string, limit?: number, offset?: number) => {
    const queryParams = new URLSearchParams();
    if (limit) queryParams.append('limit', limit.toString());
    if (offset) queryParams.append('offset', offset.toString());
    return apiRequest<{ status: string; data: any[]; message: string }>(`/users/${userId}/learning-records?${queryParams}`);
  },
  
  getUserActivities: (userId: string) =>
    apiRequest<{ status: string; data: any[]; message: string }>(`/users/${userId}/activities`),
};
