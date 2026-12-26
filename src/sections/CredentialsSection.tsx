import FadeIn from '../components/FadeIn';
import { credentials } from '../data/site';

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="relative z-10 rounded-t-[40px] bg-panel px-5 py-20 text-panel-ink sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(2.75rem, 11vw, 160px)' }}
        >
          Credentials
        </h2>
      </FadeIn>

      <ul className="mx-auto grid max-w-5xl list-none gap-x-16 md:grid-cols-2">
        {credentials.map(({ code, name, issuer }, i) => (
          <FadeIn
            as="li"
            key={name}
            delay={(i % 2) * 0.1}
            className="flex flex-col gap-3 border-t border-panel-ink/15 py-8 md:py-10"
          >
            <span
              className="font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              {code}
            </span>
            <h3 className="text-lg font-medium uppercase leading-tight md:text-xl">{name}</h3>
            <p className="font-light opacity-[var(--soft-text)] md:text-lg">{issuer}</p>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
