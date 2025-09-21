
import React, { useState, useCallback, useEffect } from 'react';
import { getVibeCheck } from '../services/geminiService';

interface VibeCheckProps {
  locationName: string;
}

const VibeCheck: React.FC<VibeCheckProps> = ({ locationName }) => {
  const [vibe, setVibe] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchVibe = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setVibe('');
    try {
      const result = await getVibeCheck(locationName);
      setVibe(result);
    } catch (err) {
      setError('Could not fetch the vibe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [locationName]);

  // Reset state when location changes
  useEffect(() => {
    setVibe('');
    setError('');
    setIsLoading(false);
  }, [locationName]);

  return (
    <div className="space-y-4">
      <h4 className="font-bold text-gray-700">AI Vibe Check ✨</h4>
      {isLoading ? (
        <div className="flex items-center space-x-2 text-gray-500">
          <div className="w-5 h-5 border-2 border-augie-blue border-t-transparent rounded-full animate-spin"></div>
          <span>Checking the vibe...</span>
        </div>
      ) : vibe ? (
        <p className="bg-blue-50 text-augie-blue p-3 rounded-lg border border-blue-200 italic">"{vibe}"</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : null}
      
      {!vibe && (
        <button
          onClick={fetchVibe}
          disabled={isLoading}
          className="w-full bg-augie-gold text-augie-blue font-semibold py-2 px-4 rounded-lg hover:bg-yellow-30'0' disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 shadow-sm"
        >
          {isLoading ? 'Loading...' : 'Get the Vibe'}
        </button>
      )}
    </div>
  );
};

export default VibeCheck;
