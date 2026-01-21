import { useEffect } from 'react';
import { usePublishStore } from '../model/usePublishStore';
import { fetchPublishToken } from '../api';
import {
  createPublisher,
  connectAndPublish,
  disconnectSession,
  getAvailableCameras,
} from '../lib/openviduPublisher';

export const useVideoPublish = (cameraId, sessionId) => {
  const { cameras, setCameraState, setCameraName, resetCamera } = usePublishStore();
  const cameraState = cameras[cameraId];

  const initCamera = async (videoSource = undefined) => {
    try {
      setCameraState(cameraId, { error: null });
      const { OV, session, publisher } = await createPublisher(videoSource);
      setCameraState(cameraId, { OV, session, publisher });
    } catch (err) {
      const errorMessage =
        err.name === 'NotAllowedError'
          ? '카메라 권한이 거부되었습니다.'
          : `카메라 초기화 실패: ${err.message}`;
      setCameraState(cameraId, { error: errorMessage });
    }
  };

  const startPublish = async () => {
    const { session, publisher, cameraName } = cameraState;

    if (!session || !publisher) {
      setCameraState(cameraId, { error: '카메라를 먼저 시작해주세요.' });
      return;
    }

    try {
      setCameraState(cameraId, { error: null });
      const token = await fetchPublishToken(sessionId, cameraName);
      await connectAndPublish(session, publisher, token, cameraName);
      setCameraState(cameraId, { isConnected: true });
    } catch (err) {
      setCameraState(cameraId, { error: `송출 실패: ${err.message}` });
    }
  };

  const stopPublish = () => {
    const { session } = cameraState;
    disconnectSession(session);
    resetCamera(cameraId);
  };

  const updateCameraName = (name) => {
    setCameraName(cameraId, name);
  };

  useEffect(() => {
    return () => {
      const { session } = cameraState;
      if (session) {
        disconnectSession(session);
      }
    };
  }, []);

  return {
    ...cameraState,
    initCamera,
    startPublish,
    stopPublish,
    updateCameraName,
    getAvailableCameras,
  };
};
