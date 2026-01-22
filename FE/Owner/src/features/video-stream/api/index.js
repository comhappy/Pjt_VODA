import api from '@/shared/api/client';

export const fetchStreamToken = async (sessionId) => {
  const response = await api.post(`/sessions/${sessionId}/connections`);
  const data = response.data;
  return data.data?.token || data.token || data.connectionToken || data;
};

export { useStreamToken } from './useStreamToken';
