import { api } from '@/shared/api';

export const fetchPublishToken = async (sessionId, cameraName) => {
  const response = await api.post(`/sessions/${sessionId}/connections`, {
    data: JSON.stringify({ name: cameraName }),
  });
  const data = response.data;
  return data.data?.token || data.token || data.connectionToken || data;
};
