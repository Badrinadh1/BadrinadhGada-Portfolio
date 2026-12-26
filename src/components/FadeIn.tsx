import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type Tag = 'div' | 'nav' | 'section' | 'li' | 'p' | 'span' | 'h1' | 'h2';
type MotionTag = ComponentType<HTMLMotionProps<'div'>>;

// motion.create() must run once per element type: a new component on every
// render would remount the subtree and restart its animation.
const cache = new Map<Tag, MotionTag>();

function motionTag(tag: Tag): MotionTag {
  let component = cache.get(tag);
  if (!component) {
    component = motion.create(tag) as unknown as MotionTag;
    cache.set(tag, component);
  }
  return component;
}

interface FadeInProps {
  children: ReactNode;
  as?: Tag;
  id?: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
}

export default function FadeIn({
  children,
  as = 'div',
  id,
  className,
  style,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeInProps) {
  const Component = motionTag(as);

  return (
    <Component
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Component>
  );
}
