import React from 'react';
import { Music, FileText } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="no-print bg-gray-800/50 backdrop-blur-sm shadow-lg p-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="text-indigo-400" size={32} />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Generador de <span className="text-indigo-400">Split Musical</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-wider text-gray-200">ONIX PUBLISHING</span>
          <Music className="text-indigo-400" size={28} />
        </div>
      </div>
    </header>
  );
};

export default Header;
