import { useState, useCallback, useRef } from 'react';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';

interface ContactSectionProps {
  email: string;
}

export function ContactSection({ email }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.className = 'fixed opacity-0 pointer-events-none';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [email]);

  return (
    <section id="contact" className="relative z-10 border-t border-white/15 bg-black text-white px-5 sm:px-8 md:px-14 pt-24 pb-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-white/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4 text-sm tracking-widest uppercase text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Initiate Collaboration</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.05] mb-8">
              Let&apos;s build something exceptional together.
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
              Available for software engineering contracts, interactive web platforms, TikTok creator consulting, and technical direction.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${email}?subject=Project%20Inquiry%20via%20Wealth%20Edge%20Studios`}
                className="inline-flex items-center gap-2.5 bg-white text-black font-semibold px-7 py-3.5 rounded-full hover:bg-neutral-200 transition-colors cursor-pointer text-sm sm:text-base"
              >
                <Mail className="w-4 h-4" />
                <span>Send a Direct Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2.5 bg-white/5 border border-white/20 text-white font-medium px-6 py-3.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer text-sm sm:text-base"
                aria-label={`Copy email address ${email}`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied {email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6">
                Direct Channels & Socials
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="https://www.tiktok.com/@developwithandrew"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-neutral-300 hover:text-white group py-1"
                  >
                    <span className="font-normal">TikTok • @developwithandrew</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                  </a>
                </li>
                <li className="border-t border-white/5 pt-4">
                  <a
                    href="https://landiviotechnologies.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-neutral-300 hover:text-white group py-1"
                  >
                    <span className="font-normal">Company • Landivio Technologies</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                  </a>
                </li>
                <li className="border-t border-white/5 pt-4">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center justify-between text-neutral-300 hover:text-white group py-1"
                  >
                    <span className="font-normal">Inquiries • {email}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-white/[0.01]">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                  Current Status: Accepting Select Projects
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Wealth Edge Studios • Andrew Osae. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-neutral-300 transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
