import { forwardRef, useEffect, useRef } from 'react';
import { Database, Cloud, PanelsTopLeft, Server, type LucideIcon } from 'lucide-react';
import { marqueeSkills, type Area } from '../data/site';

const TILE_WIDTH = 420;
const GAP = 12; // gap-3

const rowOne = marqueeSkills.slice(0, 11);
const rowTwo = marqueeSkills.slice(11);

const areaStyles: Record<Area, { icon: LucideIcon; background: string }> = {
  Backend: { icon: Server, background: 'var(--tile-backend)' },
  Frontend: { icon: PanelsTopLeft, background: 'var(--tile-frontend)' },
  Data: { icon: Database, background: 'var(--tile-data)' },
  'Cloud & DevOps': { icon: Cloud, background: 'var(--tile-cloud)' },
};

const Row = forwardRef<HTMLDivElement, { skills: typeof marqueeSkills }>(({ skills }, ref) => (
  <div
    ref={ref}
    className="flex w-max gap-3"
    // Start one full set to the left, so moving right never uncovers an empty edge.
    style={{ marginLeft: -skills.length * (TILE_WIDTH + GAP), willChange: 'transform' }}
  >
    {[...skills, ...skills, ...skills].map(({ name, area }, i) => {
      const { icon: Icon, background } = areaStyles[area];
      return (
        <div
          key={i}
          className="flex h-[270px] w-[420px] shrink-0 flex-col justify-between rounded-2xl p-8 text-white"
          style={{ background }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-light uppercase tracking-widest">{area}</span>
            <Icon size={36} strokeWidth={1.5} />
          </div>
          <span className="whitespace-nowrap text-[2.6rem] font-black uppercase leading-none tracking-tight">
            {name}
          </span>
        </div>
      );
    })}
  </div>
));
Row.displayName = 'Row';

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Written straight to the DOM: re-rendering 63 tiles per scroll event would stutter.
    const update = () => {
      if (!sectionRef.current || !rowOneRef.current || !rowTwoRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      rowOneRef.current.style.transform = `translateX(${offset - 200}px)`;
      rowTwoRef.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="flex flex-col gap-3 bg-page pb-10 pt-24 sm:pt-32 md:pt-40"
      style={{ overflowX: 'clip' }}
    >
      <Row ref={rowOneRef} skills={rowOne} />
      <Row ref={rowTwoRef} skills={rowTwo} />
    </section>
  );
}
