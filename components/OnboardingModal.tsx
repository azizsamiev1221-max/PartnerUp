import React, { useState } from 'react';
import { User } from '../types';
import { INTERESTS_SUGGESTIONS } from '../constants';

interface OnboardingModalProps {
  user: User;
  onSubmit: (updatedUser: User) => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ user, onSubmit }) => {
  const [city, setCity] = useState(user.city || '');
  const [interests, setInterests] = useState<string[]>([]);
  
  const toggleInterest = (interest: string) => {
    setInterests(prev => 
        prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) {
        alert('Пожалуйста, укажите ваш город.');
        return;
    }
     if (interests.length === 0) {
        alert('Пожалуйста, выберите хотя бы один интерес.');
        return;
    }
    onSubmit({
      ...user,
      city,
      interests,
    });
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col justify-center items-center p-4">
        <form onSubmit={handleSubmit} className="w-full max-w-lg bg-card rounded-lg shadow-xl p-8 space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-primary">Добро пожаловать, {user.name}!</h1>
                <p className="text-subtle mt-2">Давайте настроим ваш профиль, чтобы вы могли находить лучшие события.</p>
            </div>

            <div>
                <label htmlFor="city" className="block text-sm font-medium text-subtle">Ваш город</label>
                <input 
                    id="city" 
                    type="text" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={'Например, Москва'}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                />
            </div>

             <div>
                <label className="block text-sm font-medium text-subtle">Ваши интересы</label>
                <p className="text-xs text-subtle mb-3">Выберите несколько, чтобы мы могли подобрать для вас компанию.</p>
                <div className="flex flex-wrap gap-2">
                    {INTERESTS_SUGGESTIONS.map(interest => {
                        const isSelected = interests.includes(interest);
                        return (
                             <button
                                type="button"
                                key={interest}
                                onClick={() => toggleInterest(interest)}
                                className={`px-3 py-1.5 rounded-full font-semibold text-sm transition-colors duration-200 ${
                                    isSelected 
                                    ? 'bg-primary text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                {interest}
                            </button>
                        )
                    })}
                </div>
            </div>

            <button type="submit" className="w-full py-2.5 px-4 rounded-lg font-semibold text-white bg-primary hover:bg-primary-hover">
                Сохранить и продолжить
            </button>
        </form>
    </div>
  );
};

export default OnboardingModal;