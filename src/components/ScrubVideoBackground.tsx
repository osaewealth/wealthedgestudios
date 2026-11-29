import { useEffect, useRef } from 'react';

const VIDEO_URL = '/hero-scrub.mp4';

export function ScrubVideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);
  const idleTimeoutRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Critical for iOS Safari & Android Chrome: explicitly configure DOM node properties
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    // Attempt initial kickstart play to force mobile WebKit hardware decoding
    const startInitialPlayback = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Mobile decoders successfully initialized
          })
          .catch(() => {
            // Autoplay with low-power mode fallback: user touch will unlock
          });
      }
    };

    startInitialPlayback();

    // High-performance RAF loop: handles both active scrub interpolation and idle play
    const updateVideoFrame = () => {
      if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        if (isInteractingRef.current) {
          const target = targetTimeRef.current;
          const current = video.currentTime;
          const diff = target - current;

          if (Math.abs(diff) > 0.008) {
            video.currentTime = current + diff * 0.45;
          }
        }
      }
      rafIdRef.current = requestAnimationFrame(updateVideoFrame);
    };

    rafIdRef.current = requestAnimationFrame(updateVideoFrame);

    const markInteraction = () => {
      isInteractingRef.current = true;
      if (video && !video.paused) {
        video.pause();
      }

      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current);
      }

      // Resume natural ambient playback after 2.5s of no user movement
      idleTimeoutRef.current = window.setTimeout(() => {
        isInteractingRef.current = false;
        if (video) {
          video.play().catch(() => {});
        }
      }, 2500);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      markInteraction();
      const ratio = Math.max(0, Math.min(1, event.clientX / window.innerWidth));
      targetTimeRef.current = ratio * video.duration;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0 || !event.touches[0]) return;
      markInteraction();
      const ratio = Math.max(0, Math.min(1, event.touches[0].clientX / window.innerWidth));
      targetTimeRef.current = ratio * video.duration;
    };

    const handleScroll = () => {
      // In the hero section, scrolling down turns character's head
      if (window.scrollY < window.innerHeight && video && Number.isFinite(video.duration)) {
        markInteraction();
        const scrollRatio = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.8)));
        targetTimeRef.current = scrollRatio * video.duration;
      }
    };

    // First user touch/click unlocks audio/video decoder if iOS locked it
    const handleFirstUserGesture = () => {
      if (video) {
        video.muted = true;
        video.play().catch(() => {});
      }
      window.removeEventListener('touchstart', handleFirstUserGesture);
      window.removeEventListener('click', handleFirstUserGesture);
    };

    window.addEventListener('touchstart', handleFirstUserGesture, { passive: true });
    window.addEventListener('click', handleFirstUserGesture, { passive: true });

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current);
      }
      window.removeEventListener('touchstart', handleFirstUserGesture);
      window.removeEventListener('click', handleFirstUserGesture);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full object-cover object-[50%_16%] sm:object-[60%_25%] md:object-[70%_center] pointer-events-none select-none"
    />
  );
}
