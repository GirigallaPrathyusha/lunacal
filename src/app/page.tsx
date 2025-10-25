'use client';

import { useState } from 'react';
import Tabs from '@/components/Tabs';
import GalleryCarousel from '@/components/GalleryCarousel';

export default function Home() {
  const [activeTab, setActiveTab] = useState('About Me');

  return (
    <div className="min-h-screen font-sans page-container" style={{ backgroundColor: '#1A1A1A' }}>
      {/* Main Content - Responsive Layout */}
      <div className="flex flex-col lg:flex-row h-screen">
        {/* Left Side - Empty on desktop, hidden on mobile */}
        <div className="hidden lg:block w-1/2" style={{ backgroundColor: '#1A1A1A' }}></div>

        {/* Right Side - Widgets */}
        <div className="w-full lg:w-1/2 p-4 lg:p-8 flex flex-col gap-6 overflow-y-auto min-h-screen" style={{ backgroundColor: '#1A1A1A' }}>
          {/* First Box - Tabs + About Me Content */}
          <div className="glass-advanced container-advanced rounded-xl p-6 shadow-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <span className="text-white text-sm font-bold">?</span>
              </div>
              
              <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
            </div>

            {/* About Me Content */}
            <div className="flex gap-3">
              <div className="flex-1">
                <div 
                  key={activeTab}
                  className="text-white text-sm leading-relaxed max-h-32 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-600 animate-fadeIn hover:scrollbar-thumb-gray-300 transition-all duration-300"
                >
                  {activeTab === 'About Me' && "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a..."}
                  {activeTab === 'Experiences' && "I have extensive experience in sales and customer relationship management. Over the past 3 years at Salesforce, I've helped over 200 clients optimize their CRM processes and increase their sales efficiency by an average of 35%. My expertise includes lead generation, pipeline management, and team training. I've also completed advanced certifications in CRM systems and have been recognized as a top performer in my region."}
                  {activeTab === 'Recommended' && "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a..."}
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Separator Line */}
          <div className="separator-line w-full"></div>

          {/* Second Box - Gallery Carousel */}
          <GalleryCarousel />

          {/* Dynamic Separator Line */}
          <div className="separator-line w-full"></div>
        </div>
      </div>
    </div>
  );
}
