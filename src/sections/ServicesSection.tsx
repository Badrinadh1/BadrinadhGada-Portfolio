import FadeIn from '../components/FadeIn';
import { skills } from '../data/site';

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="rounded-t-[40px] bg-panel px-5 py-20 text-panel-ink sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <ul className="mx-auto max-w-5xl list-none">
        {skills.map(({ name, description, tools }, i) => (
          <FadeIn
            as="li"
            key={name}
            delay={i * 0.1}
            className="flex items-center gap-5 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
            style={{ borderTop: i === 0 ? undefined : '1px solid rgb(var(--panel-ink) / 0.15)' }}
          >
            <span
              className="min-w-[1.25em] shrink-0 font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-2 md:gap-3">
              <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed opacity-[var(--soft-text)]"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {description}
              </p>
              <p className="text-xs font-medium uppercase tracking-wide sm:text-sm">{tools.join(' / ')}</p>
            </div>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
