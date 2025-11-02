
import React, { useState } from 'react';
import Header from './components/Header';
import SplitSheetForm from './components/SplitSheetForm';
import HelpModal from './components/HelpModal';
import { HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <SplitSheetForm />
      </main>
      <button
        onClick={() => setIsHelpModalOpen(true)}
        className="no-print fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-transform duration-200 hover:scale-110"
        aria-label="Abrir asistente de IA"
      >
        <HelpCircle size={28} />
      </button>
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />
    </div>
  );
};

export default App;
