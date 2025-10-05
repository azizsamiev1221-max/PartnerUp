
import React, { useState } from 'react';
import { suggestActivity } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

const ActivitySuggester: React.FC = () => {
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion('');
    const result = await suggestActivity();
    setSuggestion(result);
    setIsLoading(false);
  };

  return (
    <div className="bg-card p-6 rounded-lg shadow-sm mt-8">
      <h3 className="text-lg font-semibold text-text mb-3 flex items-center gap-2">
        <SparklesIcon className="text-primary"/>
        Нужна идея?
      </h3>
      <p className="text-sm text-subtle mb-4">
        Не знаете, что организовать? Позвольте ИИ предложить вам идею!
      </p>
      
      {suggestion && !isLoading && (
        <div className="mb-4 p-4 bg-primary/10 border-l-4 border-primary rounded-r-lg">
          <p className="text-sm text-primary-dark font-medium">{suggestion}</p>
        </div>
      )}

      <button
        onClick={handleGetSuggestion}
        disabled={isLoading}
        className="w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-300 bg-primary text-white hover:bg-primary-hover disabled:bg-gray-300 disabled:cursor-wait"
      >
        {isLoading ? 'Думаем...' : 'Предложить идею'}
      </button>
    </div>
  );
};

export default ActivitySuggester;
