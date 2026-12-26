import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import { aboutImages, aboutText, stats } from '../data/site';

const decorations = [
  {
    src: aboutImages.moon,
    className: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: aboutImages.object,
    className: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: aboutImages.lego,
    className: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: aboutImages.group,
    className: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-60 pt-48 sm:px-8 md:px-10 md:pb-52 md:pt-20 xl:pb-20"
    >
      {decorations.map(({ src, className, delay, x }) => (
        <FadeIn
          key={src}
          delay={delay}
          x={x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute ${className}`}
        >
          <img
            src={src}
            alt=""
            className="block h-auto w-full"
            style={{ filter: 'var(--decoration-filter)' }}
          />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-14 sm:gap-16 md:gap-20">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>
          <AnimatedText
            text={aboutText}
            className="max-w-[560px] text-center font-medium leading-relaxed text-ink"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>
        <FadeIn>
          <dl className="grid grid-cols-2 gap-x-12 gap-y-8 text-center sm:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-2">
                <dt className="text-xs font-light uppercase tracking-wide text-ink sm:text-sm">{label}</dt>
                <dd
                  className="hero-heading font-black leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
        <FadeIn>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
