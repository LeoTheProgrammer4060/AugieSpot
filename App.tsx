
import React, { useState, useMemo, useCallback } from 'react';
import type { StudyLocation, Feature } from './types';
import { STUDY_LOCATIONS } from './constants';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import CampusMap from './components/CampusMap';
import LocationCard from './components/LocationCard';
import SuggestSpotModal from './components/SuggestSpotModal';

const App: React.FC = () => {
  const [locations] = useState<StudyLocation[]>(STUDY_LOCATIONS);
  const [selectedLocation, setSelectedLocation] = useState<StudyLocation | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<Feature>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleFilterChange = useCallback((feature: Feature) => {
    setActiveFilters(prevFilters => {
      const newFilters = new Set(prevFilters);
      if (newFilters.has(feature)) {
        newFilters.delete(feature);
      } else {
        newFilters.add(feature);
      }
      return newFilters;
    });
  }, []);

  const filteredLocations = useMemo(() => {
    if (activeFilters.size === 0) {
      return locations;
    }
    return locations.filter(location => {
      return Array.from(activeFilters).every(filter => location.features.includes(filter));
    });
  }, [locations, activeFilters]);

  const handleSelectLocation = useCallback((location: StudyLocation | null) => {
    setSelectedLocation(location);
  }, []);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-50 text-gray-800">
      <Header onSuggestClick={() => setIsModalOpen(true)} />
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <aside className="w-full lg:w-80 xl:w-96 bg-white border-r border-gray-200 p-6 overflow-y-auto">
          <FilterPanel activeFilters={activeFilters} onFilterChange={handleFilterChange} />
        </aside>
        <div className="flex-1 flex flex-col lg:flex-row p-4 lg:p-6 gap-6 overflow-hidden">
          <div className="w-full lg:w-3/5 h-1/2 lg:h-full flex-shrink-0">
            <CampusMap
              locations={filteredLocations}
              selectedLocation={selectedLocation}
              onSelectLocation={handleSelectLocation}
            />
          </div>
          <div className="w-full lg:w-2/5 h-1/2 lg:h-full overflow-y-auto">
            <LocationCard location={selectedLocation} />
          </div>
        </div>
      </main>
      <SuggestSpotModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
