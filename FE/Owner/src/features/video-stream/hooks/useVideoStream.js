import { useEffect, useRef } from 'react';
import { useStreamStore } from '../model/useStreamStore';
import { useStreamToken } from '../api/useStreamToken';
import { initSession, connectSession, disconnectSession } from '../lib/openviduClient';

export const useVideoStream = (sessionId) => {
  const sessionRef = useRef(null);

  const { subscribers, isConnected, error, addSubscriber, removeSubscriber, setSession, setError, reset } =
    useStreamStore();

  const { mutateAsync: fetchToken } = useStreamToken();

  const connect = async () => {
    try {
      const token = await fetchToken(sessionId);
      const session = initSession();
      sessionRef.current = session;

      await connectSession(session, token, {
        onStreamCreated: ({ streamManager, name }) => {
          addSubscriber({ streamManager, name });
        },
        onStreamDestroyed: (streamId) => {
          removeSubscriber(streamId);
        },
        onException: (exception) => {
          setError(exception.message);
        },
      });

      setSession(session);
    } catch (err) {
      setError(err.message || '연결 실패');
    }
  };

  const disconnect = () => {
    if (sessionRef.current) {
      disconnectSession(sessionRef.current);
      sessionRef.current = null;
    }
    reset();
  };

  useEffect(() => {
    if (sessionId) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [sessionId]);

  return {
    subscribers,
    isConnected,
    error,
    connect,
    disconnect,
  };
};
