import { useEffect, useRef } from 'react';
import { useStreamStore } from '../model/useStreamStore';
import { useStreamToken } from '../api/useStreamToken';
import { initSession, connectSession, disconnectSession } from '../lib/openviduClient';

export const useVideoStream = (sessionId) => {
  const sessionRef = useRef(null);

  const { session, subscribers, isConnected, error, addSubscriber, removeSubscriber, setSession, setError, reset } =
    useStreamStore();

  const { mutateAsync: fetchToken } = useStreamToken();

  const connect = async () => {
    // 이미 연결되어 있으면 스킵
    if (isConnected || session) {
      return;
    }

    try {
      const token = await fetchToken(sessionId);
      const newSession = initSession();
      sessionRef.current = newSession;

      await connectSession(newSession, token, {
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

      setSession(newSession);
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
    if (sessionId && !isConnected && !session) {
      connect();
    }

    // cleanup은 컴포넌트가 언마운트될 때만 실행되지 않도록 함
    // 마지막 사용자가 나갈 때만 연결 해제하려면 별도 로직 필요
  }, [sessionId]);

  return {
    subscribers,
    isConnected,
    error,
    connect,
    disconnect,
  };
};
