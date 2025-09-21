
import React from 'react';
import type { Feature } from '../types';
import { Feature as FeatureEnum } from '../types';

interface FilterPanelProps {
  activeFilters: Set<Feature>;
  onFilterChange: (feature: Feature) => void;
}

const features = Object.values(FeatureEnum);

const FilterPanel: React.FC<FilterPanelProps> = ({ activeFilters, onFilterChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-augie-blue">Find Your Spot</h2>
      <p className="text-gray-600">Filter by features to find the perfect study environment.</p>
      <div className="grid grid-cols-2 gap-3">
        {features.map((feature) => {
          const isActive = activeFilters.has(feature);
          return (
            <button
              key={feature}
              onClick={() => onFilterChange(feature)}
              className={`p-3 rounded-lg text-sm font-medium border-2 transition-all duration-200 text-center ${
                isActive
                  ? 'bg-augie-blue text-white border-augie-blue shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-augie-blue hover:text-augie-blue'
              }`}
            >
              {feature}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterPanel;
