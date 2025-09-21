import React from 'react';

interface HeaderProps {
  onSuggestClick: () => void;
}

// Base64 encoded PNG of the Augustana College 'A' logo
const LOGO_BASE64 = 'https://www.augustana.edu/files/2023-03/A_Yellow.png';

const Header: React.FC<HeaderProps> = ({ onSuggestClick }) => {
  return (
    <header className="bg-augie-blue text-white shadow-md w-full flex-shrink-0">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img
            src={LOGO_BASE64}
            alt="Augustana College Logo"
            className="h-8 w-8"
          />
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-augie-gold">
            Augie Study Spots Finder
          </h1>
        </div>
        <button
          onClick={onSuggestClick}
          className="bg-augie-gold text-augie-blue font-semibold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-200 shadow-sm flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
          <span className="hidden sm:inline">Suggest a Spot</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
