import { useState, useEffect } from 'react';

/**
 * Picture-in-Picture (PIP) 모드 제어 훅
 * @param {React.RefObject} videoRef - video 엘리먼트 ref
 */
export function usePictureInPicture(videoRef) {
  const [isPiPActive, setIsPiPActive] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  // PIP 지원 여부 확인
  useEffect(() => {
    setIsSupported(document.pictureInPictureEnabled || false);
  }, []);

  // PIP 진입/이탈 이벤트 리스너
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnterPiP = () => {
      setIsPiPActive(true);
      console.log('[PIP] 진입');
    };

    const handleLeavePiP = () => {
      setIsPiPActive(false);
      console.log('[PIP] 종료');
    };

    video.addEventListener('enterpictureinpicture', handleEnterPiP);
    video.addEventListener('leavepictureinpicture', handleLeavePiP);

    return () => {
      video.removeEventListener('enterpictureinpicture', handleEnterPiP);
      video.removeEventListener('leavepictureinpicture', handleLeavePiP);
    };
  }, [videoRef]);

  // PIP 진입
  const enterPiP = async () => {
    const video = videoRef.current;

    if (!video) {
      console.error('[PIP] video ref가 없습니다.');
      return;
    }

    if (!isSupported) {
      console.error('[PIP] 브라우저가 PIP를 지원하지 않습니다.');
      return;
    }

    try {
      await video.requestPictureInPicture();
    } catch (error) {
      console.error('[PIP] 진입 실패:', error);
    }
  };

  // PIP 종료
  const exitPiP = async () => {
    if (document.pictureInPictureElement) {
      try {
        await document.exitPictureInPicture();
      } catch (error) {
        console.error('[PIP] 종료 실패:', error);
      }
    }
  };

  // PIP 토글
  const togglePiP = () => {
    if (isPiPActive) {
      exitPiP();
    } else {
      enterPiP();
    }
  };

  return {
    isPiPActive,
    isSupported,
    enterPiP,
    exitPiP,
    togglePiP,
  };
}
