import { useState, useEffect, useRef } from 'react';

/**
 * 비디오 재생 제어 훅
 * @param {React.RefObject} videoRef - video 엘리먼트 ref
 */
export function useVideoControls(videoRef) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0); // 0-100%
  const [isLoading, setIsLoading] = useState(true);

  // 재생 상태 동기화
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };

    const handleWaiting = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('waiting', handleWaiting);
    video.addEventListener('canplay', handleCanPlay);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('waiting', handleWaiting);
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, [videoRef]);

  // 재생/일시정지 토글
  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  // 특정 시간으로 이동 (초 단위)
  const seekTo = (timeInSeconds) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = timeInSeconds;
  };

  // 진행률로 이동 (0-100%)
  const seekByProgress = (progressPercent) => {
    const video = videoRef.current;
    if (!video || !duration) return;

    const targetTime = (progressPercent / 100) * duration;
    seekTo(targetTime);
  };

  // 시간을 MM:SS 형식으로 변환
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '00:00';

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return {
    // 상태
    isPlaying,
    currentTime,
    duration,
    progress,
    isLoading,

    // 액션
    togglePlayPause,
    seekTo,
    seekByProgress,

    // 유틸
    formatTime,
  };
}
