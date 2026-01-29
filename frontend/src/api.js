import axios from 'axios';

const API_BASE = '/api';

export const api = axios.create({ baseURL: API_BASE });

export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete api.defaults.headers.common['Authorization'];
};

export const onboarding = async (userId, interests, level) =>
  api.post('/onboarding', { userId, interests, level });

export const submitDiagnostic = async (userId, answers) =>
  api.post('/diagnostic', { userId, answers });

export const getStudyPlan = async (userId) =>
  api.post('/study-plan', { userId });

export const saveQuizProgress = async (userId, quizId, answers, position) =>
  api.post('/quiz/save', { userId, quizId, answers, position });

export const getQuizProgress = async (userId, quizId) =>
  api.get(`/quiz/${userId}/${quizId}`);

export const smartReschedule = async (userId, daysMissed) =>
  api.post('/smart-reschedule', { userId, daysMissed });

// Demo: fetch available video lessons (stub for now)
export const getVideoLessons = async () => {
  // Call protected /videos endpoint
  return api.get('/videos');
};

export const register = async (name, email, password, role = 'student') =>
  api.post('/auth/register', { name, email, password, role });

export const login = async (email, password) =>
  api.post('/auth/login', { email, password });
