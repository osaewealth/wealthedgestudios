import { useEffect, useRef } from 'react';

const VIDEO_URL = '/hero-scrub.mp4';

export function ScrubVideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);
  const isHeroInViewRef = useRef<boolean>(true);
  const idleTimeoutRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const touchStartPos = useRef<{ x: number; y: number } | null>(null);
  const isHorizontalGesture = useRef<boolean | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Critical for iOS Safari & Android Chrome inline playback
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    // Kickstart initial mobile WebKit hardware decoding
    const startInitialPlayback = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay fallback: user tap unlocks
        });
      }
    };
    startInitialPlayback();

    // IntersectionObserver: Once user leaves hero, sleep video & stop all interactions
    const heroElement = document.getElementById('hero-section');
    let observer: IntersectionObserver | null = null;

    if (heroElement && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          const inView = entry.isIntersecting;
          isHeroInViewRef.current = inView;

          if (!inView) {
            // User scrolled past hero: stop video playback & scrubbing to free GPU
            if (video && !video.paused) {
              video.pause();
            }
          } else {
            // User returned to hero: resume ambient playback if not scrubbing
            if (video && !isInteractingRef.current) {
              video.play().catch(() => {});
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(heroElement);
    }

    // High-performance RAF loop (smooth seek with decoder-aware threshold)
    const updateVideoFrame = () => {
      if (
        isHeroInViewRef.current &&
        video &&
        video.readyState >= 1 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        if (isInteractingRef.current) {
          const target = targetTimeRef.current;
          const current = video.currentTime;
          const diff = target - current;

          // Seek only if difference is noticeable and video is not currently locked in a seek
          if (!video.seeking && Math.abs(diff) > 0.015) {
            video.currentTime = current + diff * 0.5;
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

      // Resume smooth ambient playback after 2s of no scrub movement
      idleTimeoutRef.current = window.setTimeout(() => {
        isInteractingRef.current = false;
        if (video && isHeroInViewRef.current) {
          video.play().catch(() => {});
        }
      }, 2000);
    };

    // Desktop mouse move: only trigger if hero is in view and not scrolled down
    const handleMouseMove = (event: MouseEvent) => {
      if (!isHeroInViewRef.current || window.scrollY > window.innerHeight * 0.5) return;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

      markInteraction();
      const ratio = Math.max(0, Math.min(1, event.clientX / window.innerWidth));
      targetTimeRef.current = ratio * video.duration;
    };

    // Mobile touch events: strict check so vertical page scrolling is never hijacked
    const handleTouchStart = (event: TouchEvent) => {
      if (!isHeroInViewRef.current || window.scrollY > 80 || !event.touches[0]) return;
      touchStartPos.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
      isHorizontalGesture.current = null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      // If user has scrolled down or hero is out of view, completely ignore
      if (!isHeroInViewRef.current || window.scrollY > 80 || !event.touches[0] || !touchStartPos.current) return;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

      const currentX = event.touches[0].clientX;
      const currentY = event.touches[0].clientY;
      const deltaX = Math.abs(currentX - touchStartPos.current.x);
      const deltaY = Math.abs(currentY - touchStartPos.current.y);

      // Determine intent on initial movement
      if (isHorizontalGesture.current === null && (deltaX > 8 || deltaY > 8)) {
        // If vertical movement dominates, user is scrolling down the page: DO NOT scrub
        isHorizontalGesture.current = deltaX > deltaY;
      }

      // Only scrub if the user is swiping horizontally across the character
      if (isHorizontalGesture.current) {
        markInteraction();
        const ratio = Math.max(0, Math.min(1, currentX / window.innerWidth));
        targetTimeRef.current = ratio * video.duration;
      }
    };

    const handleTouchEnd = () => {
      touchStartPos.current = null;
      isHorizontalGesture.current = null;
    };

    // First user tap unlocks decoder if mobile browser restricted it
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
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      if (observer) {
        observer.disconnect();
      }
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current);
      }
      window.removeEventListener('touchstart', handleFirstUserGesture);
      window.removeEventListener('click', handleFirstUserGesture);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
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
