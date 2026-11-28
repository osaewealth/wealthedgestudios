import { Terminal, Code2, Sparkles, TrendingUp, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const STATS = [
  { value: '100k+', label: 'Developer Community Reach on TikTok' },
  { value: 'Full-Stack', label: 'Cloud Architecture & Web Platforms' },
  { value: 'Enterprise', label: 'Engineered at Landivio Technologies' },
  { value: 'Bespoke', label: 'Motion & Interactive Web Systems' },
];

const PILLARS = [
  {
    icon: Code2,
    tag: 'ENTERPRISE ARCHITECTURE',
    title: 'Landivio Technologies',
    description:
      'Andrew\'s core technology company building enterprise-grade cloud backends, high-load APIs, and digital platforms with relentless engineering standards.',
  },
  {
    icon: TrendingUp,
    tag: 'CREATOR AUTHORITY',
    title: '@developwithandrew (TikTok)',
    description:
      'Demystifying software engineering, developer tools, and career growth for thousands of builders through viral, high-retention short-form content.',
  },
  {
    icon: Sparkles,
    tag: 'CREATIVE LABS',
    title: 'Wealth Edge Studios',
    description:
      'The creative engineering arm pioneering tactile web experiences, interactive character scrub heroes, and flagship digital products.',
  },
  {
    icon: Terminal,
    tag: 'STRATEGIC ADVISORY',
    title: 'Technical Consulting',
    description:
      'Direct consulting for startups and businesses needing fractional CTO leadership, tech stack validation, and product velocity.',
  },
];

const SKILLS = [
  'TypeScript',
  'React / Next.js',
  'Node.js',
  'Python',
  'PostgreSQL',
  'AWS & Cloud',
  'REST & GraphQL APIs',
  'Tailwind CSS',
  'Video Scrub Interactions',
  'Social Media Strategy',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/15 bg-neutral-950 text-white px-5 sm:px-8 md:px-14 py-24 sm:py-32"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Top Label */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono tracking-widest uppercase text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>01 / ABOUT ANDREW OSAE</span>
        </div>

        {/* Hero Header Statement */}
        <div className="max-w-4xl mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] mb-6">
            Building software with mathematical precision and audience-first creative vision.
          </h2>
          <p className="text-neutral-400 text-lg sm:text-xl font-normal leading-relaxed">
            I operate at the intersection of engineering rigor and digital culture—architecting scalable software by day, and educating thousands of creators and builders across the globe.
          </p>
        </div>

        {/* 4 Stat Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm"
            >
              <div className="text-2xl sm:text-4xl font-bold text-white mb-2 font-heading">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Two-Column Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16 sm:mb-20">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6 text-neutral-300 text-base sm:text-lg leading-relaxed">
            <h3 className="text-2xl font-normal text-white">
              From Enterprise Backends to Viral Developer Education
            </h3>
            <p>
              My journey as a software developer began with a passion for building systems that solve complex, real-world problems. Today, as founder of <span className="text-white font-medium">Wealth Edge Studios</span> and principal of <a href="https://landiviotechnologies.com/" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-emerald-400 transition-colors">Landivio Technologies</a>, I build full-stack web platforms and cloud-native software for ambitious companies.
            </p>
            <p>
              Simultaneously, through <a href="https://www.tiktok.com/@developwithandrew" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-emerald-400 transition-colors">@developwithandrew</a> on TikTok, I translate intricate computer science concepts, web architectures, and tech industry career strategies into punchy, high-retention video formats.
            </p>
            <p>
              Whether you need end-to-end software development, an interactive flagship web experience that commands attention, or a data-backed social media growth engine, my focus is unwavering: delivering unmatched craft, speed, and tangible business ROI.
            </p>

            <div className="pt-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                Core Competencies & Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Cards Column: Animated Stacking Pillar Cards */}
          <div className="lg:col-span-6 relative pb-12">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              const topOffset = 100 + index * 18;
              return (
                <div
                  key={pillar.title}
                  style={{
                    top: `${topOffset}px`,
                    zIndex: index + 1,
                  }}
                  className="sticky mb-6 rounded-3xl border border-white/15 bg-neutral-900/95 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_-12px_32px_rgba(0,0,0,0.7)] transition-all hover:border-white/30"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 border border-white/15 text-neutral-200">
                      0{index + 1}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-emerald-400 block mb-1">
                    {pillar.tag}
                  </span>
                  <h4 className="text-xl font-medium text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
