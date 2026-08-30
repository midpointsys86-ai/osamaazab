import React from 'react';
import { useCMS } from '../context/CMSContext';

// Clean, high-precision SVG vector icons for TikTok, Facebook, Instagram
export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .592.046.87.136V9.41a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.71a8.18 8.18 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.14z" />
  </svg>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

interface SocialLinksProps {
  className?: string;
  variant?: 'hero' | 'bar' | 'compact' | 'footer';
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  className = '',
  variant = 'bar',
}) => {
  const { data } = useCMS();
  const { contact } = data;

  const links = [
    {
      name: 'TikTok',
      url: contact.tiktok || 'https://tiktok.com/@osamaazab',
      icon: <TikTokIcon className="w-4 h-4" />,
      color: 'hover:text-[#00f2fe] hover:border-[#00f2fe]/60 hover:bg-[#00f2fe]/10',
      label: 'TikTok',
    },
    {
      name: 'Facebook',
      url: contact.facebook || 'https://facebook.com/osamaazabofficial',
      icon: <FacebookIcon className="w-4 h-4" />,
      color: 'hover:text-[#1877f2] hover:border-[#1877f2]/60 hover:bg-[#1877f2]/10',
      label: 'Facebook',
    },
    {
      name: 'Instagram',
      url: contact.instagram || 'https://instagram.com/osamaazab',
      icon: <InstagramIcon className="w-4 h-4" />,
      color: 'hover:text-[#e1306c] hover:border-[#e1306c]/60 hover:bg-[#e1306c]/10',
      label: 'Instagram',
    },
  ];

  if (variant === 'hero') {
    return (
      <div className={`flex flex-wrap items-center gap-2 sm:gap-3 ${className}`}>
        {links.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Follow Osama Azab on ${item.name}`}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#0a0f16]/90 border border-[#1e2a3b] text-[#cbd5e1] text-xs font-semibold tracking-wider transition-all duration-300 backdrop-blur-md shadow-md ${item.color}`}
          >
            {item.icon}
            <span className="font-heading font-medium tracking-wide text-[11px] sm:text-xs">{item.label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center flex-wrap gap-2 sm:gap-3 ${className}`}>
      {links.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Follow Osama Azab on ${item.name}`}
          className={`w-9 h-9 rounded-sm bg-[#0d131d]/90 border border-[#1f2c3d] text-[#94a3b8] flex items-center justify-center transition-all duration-300 shadow-sm ${item.color}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

