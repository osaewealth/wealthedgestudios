import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrubVideoBackground } from './components/ScrubVideoBackground';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { VenturesSection } from './components/VenturesSection';
import { ContactSection } from './components/ContactSection';
import { useTypewriter } from './hooks/useTypewriter';
import { ArrowDown, Check, Copy } from 'lucide-react';

const DEFAULT_PROMPT =
  'Glad you stopped in. We engineer high-performance software, bespoke web experiences, and digital brand authority. What are we building today?';

const ACTION_PILLS = [
  'Web Development',
  'Software Development',
  'Social Media Management',
  'Tech Consulting',
  'Landivio Technologies',
  'TikTok @developwithandrew',
] as const;

const RESPONSES: Record<string, string> = {
  Home: DEFAULT_PROMPT,
  'Web Development':
    'We engineer flagship websites with silky motion, tactile video scrub interactions, high conversion rates, and sub-second performance.',
  'Software Development':
    'End-to-end full-stack architectures, resilient APIs, and custom software systems engineered for scale and bulletproof reliability.',
  'Social Media Management':
    'Algorithmic content growth, viral short-form video production, and creator positioning—proven by the growth of @developwithandrew on TikTok.',
  'Tech Consulting':
    'High-impact technical advisement, architecture audits, and MVP roadmaps to accelerate delivery and eliminate technical debt.',
  'Landivio Technologies':
    'Landivio Technologies is Andrew\'s core technology company, developing enterprise digital products and modern cloud software.',
  'TikTok @developwithandrew':
    'Follow @developwithandrew on TikTok for software tutorials, engineering frameworks, and tech career insights for modern builders.',
  About:
    'Andrew Osae is a software developer, consultant, and creator at the convergence of software engineering rigor and creative media.',
  Services:
    'Editorial service offerings covering Web Development, Software Engineering, Social Media Management, and Technical Consulting.',
  Ventures:
    'Discover Landivio Technologies, @developwithandrew on TikTok, and Wealth Edge Studios—bridging engineering and digital culture.',
  Contact:
    'Ready to build or consult? Reach out directly via osaewealth@gmail.com or use the inquiry section below.',
};

const EMAIL_ADDRESS = 'osaewealth@gmail.com';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [activePrompt, setActivePrompt] = useState<string>(DEFAULT_PROMPT);
  const [typewriterDelay, setTypewriterDelay] = useState<number>(500);
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  const { displayed, done } = useTypewriter(activePrompt, 34, typewriterDelay);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSelectTopic = useCallback((topic: string) => {
    const nextMessage = RESPONSES[topic] ?? DEFAULT_PROMPT;
    setTypewriterDelay(topic === 'Home' ? 120 : 60);
    setActivePrompt(nextMessage);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = EMAIL_ADDRESS;
        textarea.setAttribute('readonly', '');
        textarea.className = 'fixed opacity-0 pointer-events-none';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <div id="top" className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black">
      {/* Interactive Hero Video Scrub Background (Unobstructed on Mobile) */}
      <ScrubVideoBackground />

      {/* Floating Capsule Header */}
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onSelectSection={handleSelectTopic}
      />

      {/* Landing Page Hero Section */}
      <main id="hero-section" className="relative z-10 min-h-screen flex flex-col justify-end pb-10 sm:pb-14 md:pb-16 lg:pb-20 px-5 sm:px-8 md:px-14 overflow-hidden pt-24">
        {/* Mobile Scrim Container: Keeps character 100% visible above while text stays readable below */}
        <div className="max-w-2xl relative z-10 bg-gradient-to-t from-black via-black/85 to-transparent pt-10 pb-2 -mx-5 px-5 sm:-mx-8 sm:px-8 md:p-0 md:bg-none rounded-t-3xl md:rounded-none">
          {/* Crisp, unblurred greeting header */}
          <div className="select-none mb-3 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2.5 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Wealth Edge Studios</span>
            </div>
            <h1 className="text-[clamp(21px,4.5vw,36px)] leading-[1.18] font-bold text-white tracking-tight">
              Hey there, meet Andrew Osae
            </h1>
            <p className="text-[clamp(13px,2.5vw,18px)] leading-snug text-neutral-300 font-normal mt-1">
              Software Developer, Consultant & Founder
            </p>
          </div>

          <p
            aria-live="polite"
            className="text-white mb-4 sm:mb-8 text-[clamp(16px,3.5vw,25px)] leading-[1.35] font-normal min-h-[50px] sm:min-h-[72px]"
          >
            {displayed}
            {!done && (
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-[1.1em] bg-emerald-400 align-middle ml-[2px] animate-blink"
              />
            )}
          </p>

          {/* DESKTOP VIEW: Full multi-pill wrapping layout */}
          <div
            className={`hidden md:flex flex-wrap gap-y-1.5 pills-reveal ${
              pillsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-[8px]'
            }`}
          >
            {ACTION_PILLS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectTopic(label)}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[14px] font-medium px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.35em] whitespace-nowrap hover:bg-black hover:text-white hover:border-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? `Copied ${EMAIL_ADDRESS} to clipboard`
                  : `Copy email address ${EMAIL_ADDRESS}`
              }
              className="inline-flex items-center justify-center gap-2 sm:gap-2.5 text-white bg-transparent border border-white/40 rounded-full text-[13px] sm:text-[14px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.35em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>
                Reach us:{' '}
                <span className="underline underline-offset-1 font-mono">
                  {EMAIL_ADDRESS}
                </span>
              </span>
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
            </button>
          </div>

          {/* MOBILE VIEW: Single sleek horizontal scroll rail (Takes only 1 neat row, NEVER covers the video face) */}
          <div
            className={`flex md:hidden flex-col gap-2.5 pills-reveal ${
              pillsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-[8px]'
            }`}
          >
            <div className="flex overflow-x-auto no-scrollbar gap-2 py-1 -mx-1 px-1">
              {ACTION_PILLS.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSelectTopic(label)}
                  className="inline-flex items-center justify-center bg-white text-black rounded-full text-[12px] font-medium px-3.5 py-1.5 whitespace-nowrap active:scale-95 transition-all shadow-sm shrink-0"
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="self-start inline-flex items-center gap-2 text-[12px] text-white/90 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 whitespace-nowrap active:scale-95 transition-all"
            >
              <span>{EMAIL_ADDRESS}</span>
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 opacity-60" />}
            </button>
          </div>

          <div className="mt-6 sm:mt-10">
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest uppercase text-neutral-400 hover:text-white transition-colors group"
            >
              <span>Scroll to explore portfolio & services</span>
              <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </main>

      {/* Subsequent Sections: About, Services, Ventures, Contact */}
      <AboutSection />
      <ServicesSection />
      <VenturesSection />
      <ContactSection email={EMAIL_ADDRESS} />
    </div>
  );
}
