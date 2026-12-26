import type { CSSProperties } from 'react';

/** Shared with the form's send button, so both always match. */
export const primaryButtonClass =
  'inline-block whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-opacity duration-200 hover:opacity-90 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base';

export const primaryButtonStyle: CSSProperties = {
  background: 'var(--button)',
  boxShadow: 'var(--button-shadow)',
  outline: '2px solid #FFFFFF',
  outlineOffset: '-3px',
};

/** Takes visitors to the contact form. */
export default function ContactButton() {
  return (
    <a href="#contact-form" className={primaryButtonClass} style={primaryButtonStyle}>
      Contact Me
    </a>
  );
}
