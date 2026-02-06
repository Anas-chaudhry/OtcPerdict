import React, { useState } from 'react';
import { ShieldAlert, Check } from 'lucide-react';

const DisclaimerModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-gray-900 max-w-md w-full rounded-2xl border border-gray-700 shadow-2xl p-6">
        <div className="flex justify-center mb-6 text-yellow-500">
          <ShieldAlert size={48} />
        </div>
        
        <h2 className="text-xl font-bold text-center text-white mb-4">
          Risk Warning & Disclaimer
        </h2>
        
        <div className="space-y-4 text-sm text-gray-300 mb-8 leading-relaxed">
          <p>
            This application is a <strong>simulator</strong> for educational and analytical purposes only. 
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Past performance does not guarantee future results.</li>
            <li>No win rate is guaranteed.</li>
            <li>OTC markets are highly volatile and risky.</li>
            <li>This is <strong>NOT</strong> financial advice.</li>
          </ul>
        </div>

        <button 
          onClick={() => setIsOpen(false)}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
        >
          <Check size={18} />
          <span>I Understand & Accept Risks</span>
        </button>
      </div>
    </div>
  );
};

export default DisclaimerModal;