'use client';

import { useState, useEffect } from 'react';

interface AboutMeCardProps {
  activeTab: string;
}

const AboutMeCard = ({ activeTab }: AboutMeCardProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getTabContent = (tab: string) => {
    switch (tab) {
      case 'About Me':
        return "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...";
      case 'Experiences':
        return "I have extensive experience in sales and customer relationship management. Over the past 3 years at Salesforce, I've helped over 200 clients optimize their CRM processes and increase their sales efficiency by an average of 35%. My expertise includes lead generation, pipeline management, and team training. I've also completed advanced certifications in CRM systems and have been recognized as a top performer in my region.";
      case 'Recommended':
        return "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...";
      default:
        return '';
    }
  };

  return (
    <div className={`glass-dark rounded-xl p-6 shadow-3xl transition-all duration-500 ${
      isVisible ? 'animate-fadeIn' : 'opacity-0'
    }`}>
      {/* Content with smooth transitions */}
      <div className="flex gap-3">
        <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center flex-shrink-0 mt-1 backdrop-blur-sm">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 bg-white/40 rounded-sm"></div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <div 
            key={activeTab}
            className="text-white text-sm leading-relaxed max-h-32 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-white/5 animate-fadeIn"
          >
            {getTabContent(activeTab)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMeCard;
