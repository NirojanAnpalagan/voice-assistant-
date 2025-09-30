
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-black bg-opacity-20 border-b border-purple-700/30 shadow-lg">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
            <i className="fas fa-camera-retro text-2xl text-white"></i>
        </div>
        <div>
            <h1 className="text-xl font-bold tracking-wider text-white">NJ CINEMATIC UNIVERSE</h1>
            <p className="text-xs text-purple-300">AI Voice Assistant</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
