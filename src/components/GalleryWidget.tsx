'use client';

import { useState, useRef, useEffect } from 'react';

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

const GalleryWidget = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<MediaItem[]>([
    { 
      id: 1, 
      src: '/api/placeholder/200/150', 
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
      src: '/api/placeholder/200/150', 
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
      src: '/api/placeholder/200/150', 
      alt: 'Modern Building 3', 
      title: 'Tech Hub Building', 
      emoji: '🏭', 
      color: 'from-pink-400 to-blue-400',
      type: 'image',
      filename: 'tech_hub_design.png',
      timestamp: '2024-12-08 09:15:33',
      size: '3.1 MB'
    },
  ]);
  const [isVisible, setIsVisible] = useState(false);
  const [isAddingImage, setIsAddingImage] = useState(false);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      prev === galleryImages.length - 1 ? 0 : prev + 1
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
        
        // Generate realistic filename and timestamp
        const now = new Date();
        const timestamp = now.toISOString().replace('T', ' ').substring(0, 19);
        const fileType = file.type.startsWith('video/') ? 'video' : 'image';
        const extension = file.name.split('.').pop() || (fileType === 'video' ? 'mp4' : 'jpg');
        
        // Generate realistic filename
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

  const removeImage = (imageId: number) => {
    setGalleryImages(prev => prev.filter(img => img.id !== imageId));
    if (currentImageIndex >= galleryImages.length - 1) {
      setCurrentImageIndex(Math.max(0, currentImageIndex - 1));
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Grid Icon */}
          <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
            <div className="grid grid-cols-3 gap-0.5">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-gray-400 rounded-sm"></div>
              ))}
            </div>
          </div>
          
          <button className="bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium">Gallery</button>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddImage}
            className="bg-gray-500 text-gray-900 px-3 py-1 rounded-full text-sm font-medium"
          >
            + ADD IMAGE
          </button>
          
          {/* Navigation arrows */}
          <div className="flex gap-1">
            <button
              onClick={handlePrevious}
              className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Images */}
      <div className="flex gap-3">
        <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 bg-gray-400 rounded-sm"></div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <div className="flex gap-3 overflow-hidden">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className={`flex-shrink-0 w-48 h-32 rounded-lg border-2 cursor-pointer ${
                  index === currentImageIndex 
                    ? 'border-gray-400' 
                    : 'border-gray-500'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <div className={`w-full h-full bg-gradient-to-br ${image.color} rounded-lg flex items-center justify-center relative overflow-hidden`}>
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-lg mb-2 mx-auto flex items-center justify-center">
                      <span className="text-white text-lg font-bold">{image.emoji}</span>
                    </div>
                    <span className="text-white text-xs font-medium bg-black/20 px-2 py-1 rounded-full">{image.title}</span>
                  </div>
                </div>
              </div>
            ))}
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

export default GalleryWidget;
