import React from 'react';
import { SocialLink } from '../types';

interface SocialButtonProps {
  link: SocialLink;
  index: number;
}

const SocialButton: React.FC<SocialButtonProps> = ({ link, index }) => {
  const Icon = link.icon;
  
  // Staggered animation delay based on index
  const animationDelay = `${0.2 + (index * 0.1)}s`;

  if (link.isPrimary) {
    return (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-full max-w-md animate-slide-up"
        style={{ animationDelay }}
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-600 to-gray-400 rounded-full opacity-20 group-hover:opacity-40 blur transition duration-500 animate-pulse-glow"></div>
        <div className="relative flex items-center justify-between w-full p-4 bg-zinc-900/50 backdrop-blur-sm border border-zinc-700/50 rounded-full hover:bg-zinc-800/80 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]">
            <div className="w-6 flex justify-center">
                 <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="flex-1 text-center text-white font-medium tracking-wide">
                {link.label}
            </span>
            {/* Spacer to balance the icon on the left for perfect centering */}
            <div className="w-6"></div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full max-w-md animate-slide-up"
      style={{ animationDelay }}
    >
      <div className="flex items-center justify-between w-full p-4 bg-zinc-900/30 backdrop-blur-sm border border-zinc-800 rounded-full hover:bg-zinc-800 hover:border-zinc-600 hover:scale-[1.02] transition-all duration-300 group">
        <div className="w-6 flex justify-center">
            <Icon className="w-5 h-5 text-zinc-300 group-hover:text-white transition-colors" />
        </div>
        <span className="flex-1 text-center text-zinc-300 group-hover:text-white font-medium tracking-wide transition-colors">
            {link.label}
        </span>
        <div className="w-6"></div>
      </div>
    </a>
  );
};

export default SocialButton;