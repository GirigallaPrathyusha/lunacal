'use client';

import { useState } from 'react';

interface MediaItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  emoji: string;
  color: string;
  type: 'image' | 'video';
  filename: string;
  timestamp: string;
  size: string;
}

interface ImageCardProps {
  image: MediaItem;
  isActive: boolean;
  onClick: () => void;
}

const ImageCard = ({ image, isActive, onClick }: ImageCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`flex-shrink-0 w-48 h-32 rounded-lg border-2 cursor-pointer transition-all duration-300 hover-lift overflow-hidden relative ${
        isActive 
          ? 'border-white/40 shadow-glow ring-2 ring-white/20' 
          : 'border-white/20 hover:border-white/30 hover:ring-1 hover:ring-white/10'
      }`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`w-full h-full bg-gradient-to-br ${image.color} rounded-lg flex items-center justify-center relative ${
        isHovered ? 'scale-105' : 'scale-100'
      } transition-transform duration-300`}>
        <div className="relative z-10 text-center">
          <div className={`w-16 h-16 bg-white/20 rounded-lg mb-2 mx-auto flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
            isHovered ? 'bg-white/30' : 'bg-white/20'
          }`}>
            <span className="text-white text-lg font-bold">{image.emoji}</span>
          </div>
          <span className="text-white text-xs font-medium bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">
            {image.title}
          </span>
        </div>
        
        {/* Hover overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-white text-xs font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              {image.type === 'video' ? '▶ Play' : 'View'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCard;
