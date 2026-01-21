import { useMutation } from '@tanstack/react-query';
import { fetchStreamToken } from './index';

export const useStreamToken = () => {
  return useMutation({
    mutationFn: (sessionId) => fetchStreamToken(sessionId),
  });
};
