import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/epoxyData';

interface BorderlessCTAProps {
  label: string;
  onClick?: () => void;
  href?: string;
  route?: PageRoute;
  onNavigate?: (route: PageRoute, hash?: string) => void;
  hash?: string;
  tone?: 'light' | 'dark' | 'cobalt' | 'aqua' | 'gold';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const TONE_CLASSES: Record<NonNullable<BorderlessCTAProps['tone']>, string> = {
  light: 'text-white hover:text-[#55D9E8]',
  dark: 'text-[#263443] hover:text-[#2459DC]',
  cobalt: 'text-[#2459DC] hover:text-[#10B8CE]',
  aqua: 'text-[#10B8CE] hover:text-[#2459DC]',
  gold: 'text-[#D8B66B] hover:text-white',
};

export const BorderlessCTA: React.FC<BorderlessCTAProps> = ({
  label,
  onClick,
  href,
  route,
  onNavigate,
  hash,
  tone = 'dark',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const toneClass = TONE_CLASSES[tone];

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`cta-link ${toneClass} ${className}`}
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={() => {
        if (onClick) onClick();
        if (route && onNavigate) onNavigate(route, hash);
      }}
      className={`cta-link ${toneClass} disabled:opacity-50 ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
    </button>
  );
};
