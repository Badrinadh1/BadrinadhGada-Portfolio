import ContactForm from '../components/ContactForm';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import ThemeToggle from '../components/ThemeToggle';
import { contactEmail, githubUrl, linkedinUrl } from '../data/site';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 -mt-10 flex min-h-screen flex-col rounded-t-[40px] bg-page px-5 pb-8 pt-20 text-ink sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center md:gap-14">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Let&rsquo;s build
            <br />
            the future
          </h2>
        </FadeIn>
        <FadeIn className="w-full max-w-4xl">
          <ContactForm />
        </FadeIn>
        <FadeIn className="flex flex-col gap-3">
          <p className="font-light uppercase tracking-wide">Open to work in the USA</p>
          <a
            href={`mailto:${contactEmail}`}
            className="break-all font-medium underline-offset-8 hover:underline"
            style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2rem)' }}
          >
            {contactEmail}
          </a>
        </FadeIn>
        <FadeIn className="flex flex-wrap items-center justify-center gap-4">
          <LiveProjectButton label="LinkedIn" url={linkedinUrl} />
          <LiveProjectButton label="GitHub" url={githubUrl} />
        </FadeIn>
      </div>
      <footer className="mt-20 flex items-center justify-between text-sm font-light uppercase tracking-wide">
        <span>&copy; {new Date().getFullYear()} Badrinadh Gada</span>
        <ThemeToggle />
        <a href="#root" className="transition-opacity duration-200 hover:opacity-70">
          Back to top
        </a>
      </footer>
    </section>
  );
}
