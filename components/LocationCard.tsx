
import React from 'react';
import type { StudyLocation } from '../types';
import VibeCheck from './VibeCheck';
import FeatureIcon from './FeatureIcon';

interface LocationCardProps {
  location: StudyLocation | null;
}

const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  if (!location) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-white rounded-xl shadow-lg p-6 text-center">
        <svg className="h-20 w-20 text-augie-blue/50 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
        <h3 className="text-xl font-bold text-augie-blue">Select a Study Spot</h3>
        <p className="text-gray-500 mt-2">Click a pin on the map to see its details and get the study vibe.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg flex flex-col h-full">
      <img
        src={location.image}
        alt={location.name}
        className="w-full h-48 object-cover rounded-t-xl"
      />
      <div className="p-6 flex-1 flex flex-col overflow-y-auto">
        <h2 className="text-2xl font-bold text-augie-blue">{location.name}</h2>
        <p className="text-md font-semibold text-gray-500 mb-4">{location.building}</p>
        <p className="text-gray-700 mb-6">{location.description}</p>
        
        <div className="mb-6">
            <h4 className="font-bold text-gray-700 mb-3">Features</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
                {location.features.map(feature => (
                    <div key={feature} className="flex items-center gap-2">
                        <FeatureIcon feature={feature} className="w-5 h-5 text-augie-blue" />
                        <span className="text-gray-600">{feature}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-200">
          <VibeCheck locationName={location.name} />
        </div>
      </div>
    </div>
  );
};

export default LocationCard;
