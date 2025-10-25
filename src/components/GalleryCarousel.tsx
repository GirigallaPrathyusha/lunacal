'use client';

import { useState, useRef, useEffect } from 'react';
import ImageCard from './ImageCard';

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

const GalleryCarousel = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<MediaItem[]>([
    { 
      id: 1, 
      src: '/images/gallery1.png', 
      alt: 'Modern Building 1', 
      title: 'Contemporary Office Complex', 
      emoji: '🏢', 
      color: 'from-blue-400 to-blue-600',
      type: 'image',
      filename: 'office_complex_2024.jpg',
      timestamp: '2024-01-15 14:30:22',
      size: '2.4 MB'
    },
    { 
      id: 2, 
      src: '/images/gallery2.png', 
      alt: 'Modern Building 2', 
      title: 'Innovation Center', 
      emoji: '🏗️', 
      color: 'from-red-500 to-yellow-500',
      type: 'video',
      filename: '20250122-1740-52.4189948.mp4',
      timestamp: '2025-01-22 17:40:52',
      size: '15.7 MB'
    },
    { 
      id: 3, 
      src: '/images/gallery3.png', 
      alt: 'Modern Building 3', 
      title: 'Tech Hub Building', 
      emoji: '🏭', 
      color: 'from-pink-400 to-blue-400',
      type: 'image',
      filename: 'tech_hub_design.png',
      timestamp: '2024-12-08 09:15:33',
      size: '3.1 MB'
    },
    { 
      id: 4, 
      src: '/images/gallery1.png', 
      alt: 'Modern Building 4', 
      title: 'Corporate Tower', 
      emoji: '🏬', 
      color: 'from-green-400 to-teal-500',
      type: 'image',
      filename: 'corporate_tower_2024.jpg',
      timestamp: '2024-02-10 11:20:15',
      size: '2.8 MB'
    },
    { 
      id: 5, 
      src: '/images/gallery2.png', 
      alt: 'Modern Building 5', 
      title: 'Research Facility', 
      emoji: '🏪', 
      color: 'from-purple-400 to-indigo-500',
      type: 'video',
      filename: '20250115-0930-15.1234567.mp4',
      timestamp: '2025-01-15 09:30:15',
      size: '18.2 MB'
    },
    { 
      id: 6, 
      src: '/images/gallery3.png', 
      alt: 'Modern Building 6', 
      title: 'Design Studio', 
      emoji: '🏛️', 
      color: 'from-orange-400 to-red-500',
      type: 'image',
      filename: 'design_studio_2024.png',
      timestamp: '2024-03-22 16:45:30',
      size: '3.5 MB'
    },
    { 
      id: 7, 
      src: '/images/gallery1.png', 
      alt: 'Modern Building 7', 
      title: 'Business Center', 
      emoji: '🏘️', 
      color: 'from-cyan-400 to-blue-500',
      type: 'image',
      filename: 'business_center_2024.jpg',
      timestamp: '2024-04-05 08:15:45',
      size: '2.1 MB'
    },
    { 
      id: 8, 
      src: '/images/gallery2.png', 
      alt: 'Modern Building 8', 
      title: 'Tech Campus', 
      emoji: '🏙️', 
      color: 'from-emerald-400 to-green-500',
      type: 'video',
      filename: '20250110-1420-30.9876543.mp4',
      timestamp: '2025-01-10 14:20:30',
      size: '22.1 MB'
    },
    { 
      id: 9, 
      src: '/images/gallery3.png', 
      alt: 'Modern Building 9', 
      title: 'Creative Hub', 
      emoji: '🏢', 
      color: 'from-rose-400 to-pink-500',
      type: 'image',
      filename: 'creative_hub_2024.png',
      timestamp: '2024-05-18 13:30:20',
      size: '4.2 MB'
    },
    { 
      id: 10, 
      src: '/images/gallery1.png', 
      alt: 'Modern Building 10', 
      title: 'Innovation Lab', 
      emoji: '🏗️', 
      color: 'from-amber-400 to-yellow-500',
      type: 'image',
      filename: 'innovation_lab_2024.jpg',
      timestamp: '2024-06-12 10:45:10',
      size: '2.9 MB'
    }
  ]);
  const [isVisible, setIsVisible] = useState(false);
  const [isAddingImage, setIsAddingImage] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => 
      prev === galleryImages.length - 1 ? 0 : prev - 1
    );
  };

  const handleAddImage = () => {
    setIsAddingImage(true);
    fileInputRef.current?.click();
    setTimeout(() => setIsAddingImage(false), 1000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const buildingEmojis = ['🏢', '🏗️', '🏭', '🏪', '🏬', '🏛️', '🏘️', '🏙️'];
        const randomEmoji = buildingEmojis[Math.floor(Math.random() * buildingEmojis.length)];
        
        const now = new Date();
        const timestamp = now.toISOString().replace('T', ' ').substring(0, 19);
        const fileType = file.type.startsWith('video/') ? 'video' : 'image';
        const extension = file.name.split('.').pop() || (fileType === 'video' ? 'mp4' : 'jpg');
        
        let filename;
        if (fileType === 'video') {
          const year = now.getFullYear();
          const month = String(now.getMonth() + 1).padStart(2, '0');
          const day = String(now.getDate()).padStart(2, '0');
          const hour = String(now.getHours()).padStart(2, '0');
          const minute = String(now.getMinutes()).padStart(2, '0');
          const second = String(now.getSeconds()).padStart(2, '0');
          const millisecond = String(now.getMilliseconds()).padStart(8, '0');
          filename = `${year}${month}${day}-${hour}${minute}-${second}.${millisecond}.${extension}`;
        } else {
          const prefixes = ['building', 'office', 'complex', 'tower', 'center', 'hub', 'facility'];
          const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
          filename = `${prefix}_${now.getFullYear()}_${Math.floor(Math.random() * 1000)}.${extension}`;
        }
        
        const newImage: MediaItem = {
          id: Date.now(),
          src: e.target?.result as string,
          alt: `Building ${fileType} ${galleryImages.length + 1}`,
          title: `New Building ${fileType === 'video' ? 'Video' : 'Image'} ${galleryImages.length + 1}`,
          emoji: randomEmoji,
          color: 'from-gray-600 to-gray-700',
          type: fileType,
          filename: filename,
          timestamp: timestamp,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        };
        setGalleryImages(prev => [...prev, newImage]);
        setCurrentImageIndex(galleryImages.length);
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollToImage = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const imageWidth = 192 + 12; // 192px (w-48) + 12px (gap-3)
      const containerWidth = container.clientWidth;
      const visibleImages = Math.floor(containerWidth / imageWidth);
      const centerOffset = (containerWidth - imageWidth) / 2;
      
      container.scrollTo({
        left: Math.max(0, (index * imageWidth) - centerOffset),
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToImage(currentImageIndex);
  }, [currentImageIndex]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollLeft = container.scrollLeft;
      const scrollWidth = container.scrollWidth - container.clientWidth;
      const progress = scrollWidth > 0 ? scrollLeft / scrollWidth : 0;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className={`glass-advanced container-advanced rounded-xl p-6 shadow-3xl transition-all duration-500 ${
      isVisible ? 'animate-fadeIn' : 'opacity-0'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Single Dot Icon */}
          <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center backdrop-blur-sm">
            <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          </div>
          
          <button className="btn-advanced bg-gradient-to-r from-black to-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm hover:from-gray-900 hover:to-black transition-all duration-300 border border-white/20 shadow-button hover:shadow-button-hover hover:scale-105">
            Gallery
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddImage}
            className={`btn-advanced bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm hover:from-gray-700 hover:to-gray-800 transition-all duration-300 border border-white/20 hover:border-white/30 shadow-button hover:shadow-button-hover hover:scale-105 ${
              isAddingImage ? 'animate-pulse-custom' : ''
            }`}
          >
            + ADD IMAGE
          </button>
          
          {/* Navigation arrows */}
          <div className="flex gap-1">
            <button
              onClick={handlePrevious}
              className="w-8 h-8 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-full flex items-center justify-center backdrop-blur-sm hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover-scale shadow-button hover:shadow-button-hover hover:scale-110"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-full flex items-center justify-center backdrop-blur-sm hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover-scale shadow-button hover:shadow-button-hover hover:scale-110"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Images with horizontal scroll */}
      <div className="flex gap-3">
        <div className="flex-1 overflow-hidden relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-3 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {galleryImages.map((image, index) => (
              <ImageCard
                key={image.id}
                image={image}
                isActive={index === currentImageIndex}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
          
          {/* Scroll indicators */}
          <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-4 h-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
          </div>
          <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-4 h-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
          </div>
          
          {/* Scroll progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${scrollProgress * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};

export default GalleryCarousel;
