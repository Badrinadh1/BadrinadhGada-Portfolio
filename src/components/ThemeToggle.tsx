import { motion, useAnimationControls } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme';

interface ThemeToggleProps {
  /** Hangs the switch from the top of its section on a straight electric wire. */
  hanging?: boolean;
}

export default function ThemeToggle({ hanging = false }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const cord = useAnimationControls();
  const label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  const Icon = theme === 'light' ? Sun : Moon;

  const push = () => {
    toggle();
    // A small tug on the wire, then it springs back.
    if (hanging) void cord.start({ y: [0, 12, -3, 0], transition: { duration: 0.45, ease: 'easeOut' } });
  };

  const button = (
    <button
      type="button"
      onClick={push}
      aria-label={label}
      title={label}
      className="group flex w-11 shrink-0 justify-center text-ink"
    >
      <span className="flex h-[52px] w-7 items-center justify-center rounded-[10px] border-2 border-ink bg-card shadow-md">
        <span className="flex h-9 w-[18px] items-center justify-center rounded-md bg-ink text-page shadow-[0_3px_0_rgb(var(--ink)/0.45)] transition duration-100 group-active:translate-y-[3px] group-active:shadow-none">
          <Icon size={13} strokeWidth={2.5} aria-hidden="true" />
        </span>
      </span>
    </button>
  );

  if (!hanging) return button;

  return (
    <motion.div
      className="absolute right-0 top-0 z-30"
      initial={{ y: -240 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.7 }}
    >
      <motion.div className="flex flex-col items-center" animate={cord}>
        {/* The wire starts above the page, so its end never shows when the switch is tugged. */}
        <span aria-hidden="true" className="-mt-16 h-[152px] w-[3px] bg-ink md:h-[184px]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-t-sm bg-ink" />
        {button}
      </motion.div>
    </motion.div>
  );
}
