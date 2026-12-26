import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function Char({ char, range, progress }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });

  const total = text.length;
  let position = 0;

  return (
    <p ref={ref} className={`relative ${className}`} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, wordIndex) => {
          const start = position;
          position += word.length + 1;
          return (
            // Grouping by word stops lines from breaking in the middle of one.
            <span key={wordIndex}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, i) => (
                  <Char
                    key={i}
                    char={char}
                    range={[(start + i) / total, (start + i + 1) / total]}
                    progress={scrollYProgress}
                  />
                ))}
              </span>{' '}
            </span>
          );
        })}
      </span>
    </p>
  );
}
