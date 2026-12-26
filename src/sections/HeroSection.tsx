import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ThemeToggle from '../components/ThemeToggle';
import { heroTagline, navLinks, portraitUrl } from '../data/site';

const fade = 'linear-gradient(to bottom, #000 82%, transparent 100%)';

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-20 flex justify-between pl-6 pr-14 pt-6 md:pl-10 md:pr-20 md:pt-8"
      >
        {navLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-xs font-medium uppercase tracking-wide text-ink sm:text-sm sm:tracking-wider transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {label}
          </a>
        ))}
      </FadeIn>

      {/* Hangs in the right margin, clear of the menu and the heading. */}
      <ThemeToggle hanging />

      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[12.6vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[13.6vw] md:-mt-5 md:text-[14.6vw] lg:text-[15.8vw]">
            Hi, i&rsquo;m badri
          </h1>
        </FadeIn>
      </div>

      {/* Positioned outside FadeIn, whose inline transform would replace the translate classes. */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[320px] sm:translate-y-0 md:w-[400px] lg:w-[min(520px,54vh)]">
        {/* Soft light behind the photo, so he stands out from the page. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-1/3 -top-[12%] bottom-0"
          style={{ background: 'var(--glow)' }}
        />
        <FadeIn delay={0.6} y={30} className="relative">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img src={portraitUrl} alt="Badrinadh Gada" className="block h-auto w-full"
              // Fades out the straight edge where the photo is cropped.
              style={{ maskImage: fade, WebkitMaskImage: fade }}
              draggable={false} />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[165px] font-light uppercase leading-snug tracking-wide text-ink lg:max-w-[230px] xl:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {heroTagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
