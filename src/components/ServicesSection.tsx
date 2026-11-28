import { ArrowUpRight, Code2, Globe, Share2, Briefcase } from 'lucide-react';

interface ServiceItem {
  number: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  icon: typeof Globe;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'WEB DEVELOPMENT',
    category: 'Interactive Flagships & Performance',
    description:
      'Creation of bespoke, high-performance websites and flagship interactive experiences tailored to specific brand and conversion needs. Ideal for startups, high-end portfolios, and digital products.',
    deliverables: [
      'Interactive Video & Motion Systems',
      'High-Conversion Landing Pages',
      'Next.js / Vite / Tailwind Architecture',
      'Sub-Second Performance & SEO',
    ],
    icon: Globe,
  },
  {
    number: '02',
    title: 'SOFTWARE DEVELOPMENT',
    category: 'Full-Stack Architecture & Cloud APIs',
    description:
      'Full-stack engineering of robust web applications, resilient backend architectures, and secure API integrations built to handle high concurrency and mission-critical workflows.',
    deliverables: [
      'Full-Stack Cloud & SaaS Applications',
      'RESTful & GraphQL API Infrastructure',
      'Database Design & Query Tuning',
      'Scalable Microservices (AWS / GCP / Docker)',
    ],
    icon: Code2,
  },
  {
    number: '03',
    title: 'SOCIAL MEDIA MANAGEMENT',
    category: 'Creator Strategy & Video-First Growth',
    description:
      'Algorithmic content strategy and video-first branding that turns technical expertise into engaged communities. Backed by real-world growth on TikTok as @developwithandrew.',
    deliverables: [
      'Short-Form Video Production (TikTok / Reels / Shorts)',
      'High-Retention Scriptwriting & Hook Architecture',
      'Creator Brand Positioning & Tech Influence',
      'Audience Engagement & Growth Analytics',
    ],
    icon: Share2,
  },
  {
    number: '04',
    title: 'TECHNICAL CONSULTING',
    category: 'Fractional CTO & Strategic Advisement',
    description:
      'Strategic engineering advisement for founders and executives navigating tech stack decisions, architectural reviews, and product roadmap acceleration.',
    deliverables: [
      'System Architecture & Security Audits',
      'Fractional Technical Leadership (CTO Advisement)',
      'MVP Scoping & Rapid Prototyping',
      'Tech Debt Elimination & Team Acceleration',
    ],
    icon: Briefcase,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 bg-white text-black py-24 sm:py-32 px-5 sm:px-8 md:px-14 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Giant Editorial Header matching reference design */}
        <div className="mb-14 sm:mb-20">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono tracking-widest uppercase text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            <span>02 / SERVICES & CAPABILITIES</span>
          </div>
          <h2 className="text-[clamp(46px,11vw,130px)] font-black uppercase tracking-[-0.04em] leading-[0.85] text-black">
            SERVICES
          </h2>
        </div>

        {/* Animated Stacking Card Deck (Each card sticks and stacks on scroll) */}
        <div className="relative pb-16 sm:pb-24">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            // Sticky top offset: Each card docks slightly lower to form a visible deck of tabs
            const topOffset = 100 + index * 22;

            return (
              <div
                key={service.number}
                style={{
                  top: `${topOffset}px`,
                  zIndex: index + 1,
                }}
                className="sticky mb-12 sm:mb-20 rounded-[28px] sm:rounded-[38px] border border-black/15 bg-white p-6 sm:p-10 md:p-14 shadow-[0_-12px_36px_rgba(0,0,0,0.09)] transition-all duration-300 hover:border-black/30"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
                  {/* Left Column: Big Bold Number (01, 02...) & Icon */}
                  <div className="md:col-span-3 flex md:flex-col justify-between items-baseline md:items-start border-b md:border-b-0 md:border-r border-black/10 pb-4 md:pb-0 md:pr-6">
                    <div>
                      <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-500 block mb-1">
                        SERVICE
                      </span>
                      <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-black block leading-none font-heading">
                        {service.number}
                      </span>
                    </div>

                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center mt-0 md:mt-8 text-black">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>

                  {/* Right Column: Title, Category, Description & Deliverables */}
                  <div className="md:col-span-9 max-w-3xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                        {service.category}
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black/70 hover:text-black hover:underline underline-offset-4 transition-all"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase text-black mb-4">
                      {service.title}
                    </h3>

                    <p className="text-neutral-700 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>

                    {/* Key Deliverables Pills */}
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-3">
                        Key Capabilities & Deliverables
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full border border-black/15 text-neutral-800 bg-black/[0.03] hover:bg-black hover:text-white transition-colors cursor-default"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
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
