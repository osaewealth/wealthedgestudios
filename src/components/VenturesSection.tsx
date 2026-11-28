import { ArrowUpRight, ExternalLink, Globe, Smartphone, Sparkles, Building2, Tv, Palette } from 'lucide-react';

const VENTURES = [
  {
    number: '01',
    title: 'Landivio Technologies',
    role: 'Founder & Principal Engineer',
    category: 'Technology Company & Agency',
    icon: Building2,
    gradient: 'from-blue-950/40 via-neutral-900/50 to-neutral-950',
    description:
      'Andrew\'s core technology company delivering enterprise-grade cloud backends, scalable web architectures, and mission-critical software solutions for ambitious organizations.',
    link: 'https://landiviotechnologies.com/',
    linkLabel: 'landiviotechnologies.com',
    tags: ['Software Agency', 'Cloud Systems', 'Full-Stack Architecture', 'Enterprise SLAs'],
    highlight: 'Flagship Firm',
    stats: [
      { label: 'Focus', value: 'Cloud & Web Platforms' },
      { label: 'Role', value: 'Founder & Lead Engineer' },
      { label: 'Status', value: 'Active Client Deployments' },
    ],
  },
  {
    number: '02',
    title: '@developwithandrew',
    role: 'Tech Creator & Educator',
    category: 'TikTok & Developer Media',
    icon: Tv,
    gradient: 'from-purple-950/40 via-neutral-900/50 to-neutral-950',
    description:
      'The premier short-form developer channel on TikTok where Andrew demystifies software engineering, shares actionable coding frameworks, tech reviews, and career strategy.',
    link: 'https://www.tiktok.com/@developwithandrew',
    linkLabel: 'tiktok.com/@developwithandrew',
    tags: ['Short-Form Video', 'Tech Education', 'Coding Paradigms', 'Developer Community'],
    highlight: 'Main Channel',
    stats: [
      { label: 'Platform', value: 'TikTok' },
      { label: 'Audience', value: '100k+ Tech Community' },
      { label: 'Content', value: 'Software & Career Guides' },
    ],
  },
  {
    number: '03',
    title: 'Wealth Edge Studios',
    role: 'Founder & Creative Director',
    category: 'Creative Technology Studio',
    icon: Palette,
    gradient: 'from-emerald-950/40 via-neutral-900/50 to-neutral-950',
    description:
      'The creative engineering arm dedicated to tactile digital products, cutting-edge web interfaces, and high-conversion motion and media systems.',
    link: '#top',
    linkLabel: 'wealthedgestudios.com',
    tags: ['Creative Studio', 'Interactive 3D/Video', 'Brand Experiences', 'Digital Craft'],
    highlight: 'Studio Labs',
    stats: [
      { label: 'Specialty', value: 'Tactile Scrub Heroes' },
      { label: 'Aesthetic', value: 'Minimal Dark Editorial' },
      { label: 'Impact', value: 'High Brand Conversion' },
    ],
  },
];

export function VenturesSection() {
  return (
    <section id="ventures" className="relative z-10 border-t border-white/15 bg-neutral-950 text-white px-5 sm:px-8 md:px-14 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3 text-xs font-mono tracking-widest uppercase text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>03 / VENTURES & ECOSYSTEM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-tight">
              Where engineering meets audience and venture building.
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm sm:text-base leading-relaxed">
            Exploring new paradigms across software development, digital agency consulting, and impactful educational media.
          </p>
        </div>

        {/* Animated Stacking Venture Cards */}
        <div className="relative pb-16 sm:pb-24">
          {VENTURES.map((item, index) => {
            const Icon = item.icon;
            const topOffset = 100 + index * 24;

            return (
              <div
                key={item.title}
                style={{
                  top: `${topOffset}px`,
                  zIndex: index + 1,
                }}
                className={`sticky mb-12 sm:mb-20 rounded-[28px] sm:rounded-[36px] border border-white/20 p-6 sm:p-10 md:p-12 bg-gradient-to-br ${item.gradient} backdrop-blur-2xl shadow-[0_-16px_40px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-white/40`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 mb-8 border-b border-white/10 gap-6">
                  <div className="flex items-baseline sm:items-center gap-6 sm:gap-8">
                    <span className="text-5xl sm:text-7xl font-black tracking-tight text-white leading-none font-heading">
                      {item.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                          {item.highlight}
                        </span>
                        <span className="text-neutral-500">•</span>
                        <span className="text-xs font-mono text-neutral-400">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-normal text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <a
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/30 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wider uppercase text-white hover:bg-white hover:text-black transition-all self-start lg:self-auto shrink-0 shadow-sm"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                  <div className="lg:col-span-8">
                    <p className="text-neutral-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-normal">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-neutral-200 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 grid grid-cols-1 gap-2.5 bg-black/40 border border-white/10 p-5 rounded-2xl backdrop-blur-md">
                    {item.stats.map((stat) => (
                      <div key={stat.label} className="flex justify-between items-center text-xs py-1 border-b border-white/5 last:border-0">
                        <span className="text-neutral-400 font-mono">{stat.label}</span>
                        <span className="text-white font-medium">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
