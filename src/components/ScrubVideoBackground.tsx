import { useEffect, useRef } from 'react';

const VIDEO_URL = '/hero-scrub.mp4';

export function ScrubVideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Direct, ultra-responsive requestAnimationFrame ticker
    const updateVideoFrame = () => {
      if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        const target = targetTimeRef.current;
        const current = video.currentTime;
        const diff = target - current;

        // Immediate fast update with micro-threshold
        if (Math.abs(diff) > 0.008) {
          video.currentTime = current + diff * 0.45;
        }
      }
      rafIdRef.current = requestAnimationFrame(updateVideoFrame);
    };

    rafIdRef.current = requestAnimationFrame(updateVideoFrame);

    const handleMouseMove = (event: MouseEvent) => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const ratio = Math.max(0, Math.min(1, event.clientX / window.innerWidth));
      targetTimeRef.current = ratio * video.duration;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0 || !event.touches[0]) return;
      const ratio = Math.max(0, Math.min(1, event.touches[0].clientX / window.innerWidth));
      targetTimeRef.current = ratio * video.duration;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full object-cover object-[50%_16%] sm:object-[60%_25%] md:object-[70%_center] pointer-events-none select-none"
    />
  );
}
