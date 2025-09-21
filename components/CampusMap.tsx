
import React from 'react';
import type { StudyLocation } from '../types';
import { CAMPUS_MAP_URL } from '../constants';

interface CampusMapProps {
  locations: StudyLocation[];
  selectedLocation: StudyLocation | null;
  onSelectLocation: (location: StudyLocation) => void;
}

const CampusMap: React.FC<CampusMapProps> = ({ locations, selectedLocation, onSelectLocation }) => {
  return (
    <div className="w-full h-full bg-gray-200 rounded-xl shadow-lg overflow-hidden relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${CAMPUS_MAP_URL})` }}
        aria-label="Augustana College Campus Map"
      ></div>
      {locations.map((location) => {
        const isSelected = selectedLocation?.id === location.id;
        return (
          <button
            key={location.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 focus:outline-none"
            style={{ left: `${location.coords.x}%`, top: `${location.coords.y}%` }}
            onClick={() => onSelectLocation(location)}
            aria-label={`Select ${location.name}`}
          >
            <span className={`block w-4 h-4 rounded-full bg-augie-blue border-2 ${isSelected ? 'border-white' : 'border-augie-gold'} shadow-md`}></span>
            <span className={`absolute block w-8 h-8 rounded-full bg-augie-gold/50 animate-ping ${isSelected ? 'scale-100' : 'scale-0'}`}></span>
            <span className={`absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-augie-blue text-xs font-bold py-1 px-2 rounded-md shadow-sm transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-0'}`}>
              {location.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CampusMap;
