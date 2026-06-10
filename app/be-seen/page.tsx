import NavClient from './NavClient'
import Reveal from './Reveal'
import ContactForm from './ContactForm'

const serif = { fontFamily: "'Outfit', sans-serif" }

export default function BeSeenPage() {
  return (
    <main
      id="top"
      className="min-h-[100dvh] text-[#ede8e0]"
      style={{ background: '#0e0d0b', ...serif }}
    >
      <NavClient />

      {/* ── HERO ── */}
      <section className="relative min-h-[100dvh] flex items-end pb-20 md:pb-24 overflow-hidden">
        {/* Atmospheric gradient background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 70% 40%, rgba(201,169,110,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,169,110,0.04) 0%, transparent 60%)',
          }}
        />
        {/* Film grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          }}
        />

        {/* Right-side decorative rule */}
        <div className="absolute right-10 top-32 bottom-20 w-px bg-gradient-to-b from-transparent via-[#2a2720] to-transparent hidden lg:block" />

        {/* Vertical kicker text */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-12 bg-[#c9a96e] opacity-50" />
          <p
            className="text-[10px] tracking-[0.3em] uppercase text-[#7c7568] rotate-90 whitespace-nowrap"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Toronto · Film & Photography
          </p>
        </div>

        <div className="max-w-[1320px] mx-auto px-6 md:px-10 w-full">
          <div className="max-w-[680px]">
            <Reveal direction="none" delay={100}>
              <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-6">
                Toronto · Film, Photography & Creative Direction
              </p>
            </Reveal>

            <Reveal direction="up" delay={180}>
              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.92] mb-8"
                style={{ letterSpacing: '-0.03em' }}
              >
                Be Seen.{' '}
                <span
                  className="block"
                  style={{
                    background: 'linear-gradient(135deg, #c9a96e 0%, #ede8e0 60%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Be Undeniable.
                </span>
              </h1>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <p className="text-lg md:text-xl text-[#9e9890] leading-[1.65] max-w-[520px] mb-10">
                A Toronto creative studio turning raw moments into films and images people can't look away from.
              </p>
            </Reveal>

            <Reveal direction="up" delay={340}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="group relative px-8 py-4 bg-[#c9a96e] text-[#0e0d0b] text-sm font-semibold tracking-[0.12em] uppercase overflow-hidden"
                >
                  <span
                    className="absolute inset-0 bg-[#ede8e0] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }}
                    aria-hidden
                  />
                  <span className="relative z-10">Start a Project</span>
                </a>
                <a
                  href="#work"
                  className="px-8 py-4 border border-[#2a2720] text-[#ede8e0] text-sm font-medium tracking-[0.1em] uppercase hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors duration-300"
                >
                  See the Work
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-8 bg-[#ede8e0] origin-top" style={{ animation: 'scrollPulse 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ── INTRO BAND ── */}
      <section className="border-y border-[#1e1d1a] py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <Reveal direction="up" delay={0}>
            <p className="text-base md:text-lg lg:text-xl text-[#9e9890] leading-[1.7] max-w-[760px]">
              Be Seen Studio is a Toronto-based creative studio specializing in videography, photography, and creative direction
              for individuals, brands, and events. We approach every project with a filmmaker's eye and a storyteller's instinct —
              turning raw moments into polished, intentional visual narratives that are as emotionally resonant as they are
              strategically purposeful.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <Reveal direction="up" delay={0}>
              <div>
                <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-4">Services</p>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                  Three ways to<br />work together.
                </h2>
              </div>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <p className="text-[#7c7568] text-sm leading-relaxed max-w-[280px]">
                Pick the one that fits where you are — or we'll build something custom.
              </p>
            </Reveal>
          </div>

          {/* Asymmetric services layout */}
          <div className="space-y-px">
            {[
              {
                num: '01',
                title: 'Brand Films & Commercials',
                body: 'Cinematic brand videos, commercials, and campaign content built to sell a feeling — not just a product. From concept to final cut, we make films that stop the scroll and earn trust.',
                tag: 'Video Production',
                wide: true,
              },
              {
                num: '02',
                title: 'Editorial & Portrait Photography',
                body: 'Fashion editorials, portraits, and press-kit imagery for people and brands who need to look the part. High-production polish with real personality — the kind of images that refresh an entire presence.',
                tag: 'Photography',
                wide: false,
              },
              {
                num: '03',
                title: 'Events & Coverage',
                body: 'Full event documentation for brands, corporate teams, and non-profits. We capture the energy in the room so your next launch, gala, or campaign has proof worth sharing.',
                tag: 'Events',
                wide: false,
              },
            ].map((s, i) => (
              <Reveal key={s.num} direction="up" delay={i * 80}>
                <div
                  className="group border border-[#1e1d1a] p-8 md:p-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-10 hover:border-[#2a2720] hover:bg-[#121110] transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-12">
                    <span className="text-xs font-medium text-[#3a3830] tracking-[0.1em]">{s.num}</span>
                  </div>
                  <div className={`flex-1 ${s.wide ? '' : ''}`}>
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{s.title}</h3>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e] border border-[#c9a96e] border-opacity-30 px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:inline-block">
                        {s.tag}
                      </span>
                    </div>
                    <p className="text-[#7c7568] leading-[1.65] max-w-[580px]">{s.body}</p>
                  </div>
                  <div className="flex-shrink-0 hidden lg:flex items-center self-center">
                    <span className="text-[#2a2720] group-hover:text-[#c9a96e] transition-colors duration-300 text-2xl">→</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" delay={0}>
            <p className="mt-8 text-sm text-[#4a4640]">
              Not sure which one?{' '}
              <a href="#contact" className="text-[#c9a96e] hover:underline underline-offset-4">
                Start a project and we'll figure it out together.
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WORK / PORTFOLIO ── */}
      <section id="work" className="py-24 md:py-32 border-t border-[#1e1d1a]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="mb-16">
            <Reveal direction="up" delay={0}>
              <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-4">Portfolio</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
                The work speaks first.
              </h2>
              <p className="text-[#7c7568] text-base">A look at recent films, editorials, and events.</p>
            </Reveal>
          </div>

          {/* Asymmetric portfolio grid */}
          <div className="grid grid-cols-1 md:grid-cols-[5fr_3fr] gap-px">
            <Reveal direction="up" delay={0}>
              <div
                className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px] bg-[#161511] flex items-end p-6 overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#c9a96e] mb-1">Brand Film</p>
                  <p className="text-[#ede8e0] font-medium">Featured Project</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-[#2a2720] text-sm tracking-[0.2em] uppercase">Stephanie's work here</p>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-rows-2 gap-px">
              {['Editorial', 'Event'].map((type, i) => (
                <Reveal key={type} direction="up" delay={120 + i * 80}>
                  <div className="relative bg-[#161511] aspect-square md:aspect-auto flex items-end p-5 overflow-hidden group cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e] mb-0.5">{type}</p>
                      <p className="text-[#ede8e0] text-sm font-medium">Selected Work</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-[#2a2720] text-xs tracking-[0.15em] uppercase">{type}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT / FOUNDER ── */}
      <section id="about" className="py-24 md:py-32 border-t border-[#1e1d1a]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-start">
            <Reveal direction="left" delay={0}>
              <div>
                <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-4">About</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight">
                  Behind<br />the lens.
                </h2>
                {/* Decorative line */}
                <div className="mt-8 w-12 h-px bg-[#c9a96e] opacity-60" />
              </div>
            </Reveal>

            <Reveal direction="up" delay={120}>
              <div className="space-y-6">
                <p className="text-base md:text-lg text-[#9e9890] leading-[1.7]">
                  Founded by{' '}
                  <span className="text-[#ede8e0] font-medium">Stephanie Neme</span>, the studio was built on a simple belief:
                  great storytelling is the foundation of every powerful image and film. Stephanie brings a hands-on, deeply
                  personal approach to every project — from intimate portrait sessions to high-production brand campaigns —
                  treating each frame as part of a bigger story.
                </p>
                <p className="text-base md:text-lg text-[#9e9890] leading-[1.7]">
                  The result is work that doesn't just look good.
                  <span className="text-[#ede8e0] font-medium"> It means something.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── APPROACH ── */}
      <section className="py-24 md:py-32 border-t border-[#1e1d1a]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="mb-16">
            <Reveal direction="up" delay={0}>
              <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-4">Approach</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">How we work.</h2>
            </Reveal>
          </div>

          {/* Offset principles layout */}
          <div className="grid md:grid-cols-3 gap-px">
            {[
              {
                title: 'Intentional by default',
                body: 'Nothing in the frame is an accident. Every choice — light, motion, silence — serves the story.',
              },
              {
                title: 'Authentic, not over-produced',
                body: 'Real moments, elevated. We sharpen what's already there instead of staging something you're not.',
              },
              {
                title: 'Built to last',
                body: 'Crafted with the precision to still feel sharp years from now — not just on launch day.',
              },
            ].map((p, i) => (
              <Reveal key={p.title} direction="up" delay={i * 80}>
                <div className={`border-t border-[#1e1d1a] pt-8 pr-8 ${i > 0 ? 'md:mt-0' : ''}`}
                  style={{ marginTop: i === 1 ? '3rem' : i === 2 ? '0' : 0 }}
                >
                  <h3 className="text-lg md:text-xl font-semibold tracking-tight mb-4">{p.title}</h3>
                  <p className="text-[#7c7568] leading-[1.65] text-sm md:text-base">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 md:py-32 border-t border-[#1e1d1a]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="mb-16">
            <Reveal direction="up" delay={0}>
              <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-4">Testimonials</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">Stories worth sharing.</h2>
              <p className="text-[#7c7568] mt-4 text-base">What it's like to work with the studio, in our clients' words.</p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-[3fr_2fr] gap-px">
            {[
              { quote: 'Client quote placeholder', name: 'Name', title: 'Title / Brand', large: true },
              { quote: 'Client quote placeholder', name: 'Name', title: 'Title / Brand', large: false },
            ].map((t, i) => (
              <Reveal key={i} direction="up" delay={i * 100}>
                <div className={`border border-[#1e1d1a] p-8 md:p-10 flex flex-col justify-between gap-8 ${t.large ? 'md:p-12' : ''}`}>
                  <p className={`text-[#9e9890] leading-[1.7] italic ${t.large ? 'text-lg md:text-xl' : 'text-base'}`}>
                    "{t.quote}"
                  </p>
                  <div>
                    <p className="text-[#ede8e0] font-medium text-sm">— {t.name}</p>
                    <p className="text-[#4a4640] text-xs tracking-[0.1em] mt-0.5">{t.title}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA / CONTACT ── */}
      <section id="contact" className="py-24 md:py-32 border-t border-[#1e1d1a]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-[1fr_1fr] gap-16 md:gap-24 items-start">
            <div>
              <Reveal direction="up" delay={0}>
                <p className="text-xs tracking-[0.28em] uppercase text-[#c9a96e] mb-6">Contact</p>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight mb-6">
                  Let's make something undeniable.
                </h2>
                <p className="text-[#7c7568] text-base leading-[1.65] max-w-[400px] mb-8">
                  Tell us what you're building — a brand, a campaign, a moment — and we'll show you how to make people remember it.
                </p>
                <p className="text-sm text-[#4a4640]">
                  Prefer to talk it through first?{' '}
                  <a href="#contact" className="text-[#c9a96e] hover:underline underline-offset-4">
                    Book a quick call.
                  </a>
                </p>
              </Reveal>
            </div>

            <Reveal direction="up" delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#1e1d1a] py-10">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#ede8e0] mb-1">Be Seen Studio</p>
            <p className="text-xs text-[#4a4640]">Toronto, ON</p>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 text-xs text-[#4a4640]">
            <a href="mailto:" className="hover:text-[#c9a96e] transition-colors duration-200">[email]</a>
            <a href="https://instagram.com" className="hover:text-[#c9a96e] transition-colors duration-200">[Instagram]</a>
          </div>

          <p
            className="text-xs tracking-[0.2em] uppercase text-[#2a2720]"
          >
            Be Seen. Be Undeniable.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 0.4; }
          50% { transform: scaleY(1.5); opacity: 0.15; }
        }
        * { font-family: 'Outfit', sans-serif; }
      `}</style>
    </main>
  )
}
