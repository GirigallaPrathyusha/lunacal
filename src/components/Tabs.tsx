'use client';

import { useState } from 'react';

interface TabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Tabs = ({ activeTab, onTabChange }: TabsProps) => {
  const tabs = ['About Me', 'Experiences', 'Recommended'];

  return (
    <div className="bg-black/40 rounded-full p-1 backdrop-blur-sm border border-white/10 shadow-navbar">
      <div className="flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === tab
                ? 'bg-gray-600 text-white border border-white/25 shadow-button'
                : 'text-gray-300 hover:text-white hover:bg-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
