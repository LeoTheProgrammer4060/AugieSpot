
import React, { useState } from 'react';
import { submitNewSpot } from '../services/geminiService';

interface SuggestSpotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SubmissionResponse {
    confirmationMessage: string;
    suggestedTags: string[];
}

const SuggestSpotModal: React.FC<SuggestSpotModalProps> = ({ isOpen, onClose }) => {
  const [spotName, setSpotName] = useState('');
  const [spotDescription, setSpotDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState<SubmissionResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotName || !spotDescription) return;

    setIsSubmitting(true);
    setResponse(null);
    const result = await submitNewSpot(spotName, spotDescription);
    setResponse(result);
    setIsSubmitting(false);
  };
  
  const handleClose = () => {
    onClose();
    // Reset state after a short delay to allow closing animation
    setTimeout(() => {
        setSpotName('');
        setSpotDescription('');
        setResponse(null);
    }, 300);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 m-4 relative transform transition-all duration-300 ease-out scale-95 opacity-0 animate-fade-in-scale">
        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        {!response ? (
            <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold text-augie-blue">Suggest a New Spot</h2>
                <div>
                    <label htmlFor="spotName" className="block text-sm font-medium text-gray-700 mb-1">Spot Name</label>
                    <input
                        type="text"
                        id="spotName"
                        value={spotName}
                        onChange={(e) => setSpotName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-augie-blue focus:border-augie-blue"
                        placeholder="e.g., Comfy Couch in Bergendoff"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="spotDescription" className="block text-sm font-medium text-gray-700 mb-1">Why is it a great spot?</label>
                    <textarea
                        id="spotDescription"
                        value={spotDescription}
                        onChange={(e) => setSpotDescription(e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-augie-blue focus:border-augie-blue"
                        placeholder="It's quiet, has great lighting, and outlets are nearby..."
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting || !spotName || !spotDescription}
                    className="w-full bg-augie-blue text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Submitting...
                        </>
                    ) : (
                        'Submit Suggestion'
                    )}
                </button>
            </form>
        ) : (
            <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold text-augie-blue">Thanks for your suggestion!</h2>
                <p className="text-gray-600">{response.confirmationMessage}</p>
                {response.suggestedTags && response.suggestedTags.length > 0 && (
                    <div>
                        <p className="font-semibold text-gray-700 mt-4 mb-2">Our AI thinks these tags fit:</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {response.suggestedTags.map(tag => (
                                <span key={tag} className="bg-blue-100 text-augie-blue text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
                            ))}
                        </div>
                    </div>
                )}
                <button
                    onClick={handleClose}
                    className="mt-6 w-full bg-augie-gold text-augie-blue font-semibold py-2.5 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-200"
                >
                    Close
                </button>
            </div>
        )}
        <style>{`
          @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in-scale {
            animation: fade-in-scale 0.2s ease-out forwards;
          }
        `}</style>
      </div>
    </div>
  );
};

export default SuggestSpotModal;
