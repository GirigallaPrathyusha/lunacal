'use client';

import { useState, useEffect } from 'react';

const TabWidget = () => {
  const [activeTab, setActiveTab] = useState('About Me');
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const tabs = ['About Me', 'Experiences', 'Recommended'];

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
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">?</span>
        </div>
        
        {/* Grid Icon */}
        <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-gray-400 rounded-sm"></div>
            ))}
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                activeTab === tab
                  ? 'bg-gray-500 text-gray-900'
                  : 'bg-gray-700 text-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex gap-3">
        <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 bg-gray-400 rounded-sm"></div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <div className="text-gray-200 text-sm leading-relaxed max-h-32 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-700">
            {getTabContent(activeTab)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabWidget;
