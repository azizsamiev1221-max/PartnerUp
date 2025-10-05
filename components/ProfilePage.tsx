import React from 'react';
import { User } from '../types';
import StarRating from './StarRating';

interface ProfilePageProps {
  currentUser: User;
  allUsers: User[];
  onSwitchUser: (userId: number) => void;
  onLogout: () => void;
  onCreatePersonalChat: (otherUserId: number) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ currentUser, allUsers, onSwitchUser, onLogout, onCreatePersonalChat }) => {
  const averageRating = currentUser.reviews.length > 0
    ? currentUser.reviews.reduce((acc, review) => acc + review.rating, 0) / currentUser.reviews.length
    : 0;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card shadow-lg rounded-lg p-6">
        <div className="flex flex-col items-center text-center">
            <img 
                src={currentUser.avatar.replace('40/40', '128/128')} // get a larger image
                alt={currentUser.name} 
                className="w-32 h-32 rounded-full border-4 border-primary"
            />
            <h1 className="mt-4 text-3xl font-bold text-text">{currentUser.name}</h1>
            <p className="text-subtle">{currentUser.city}</p>
            {currentUser.reviews.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                    <StarRating rating={averageRating} />
                    <span className="font-bold text-text">{averageRating.toFixed(1)}</span>
                    <span className="text-sm text-subtle">({currentUser.reviews.length} отзывов)</span>
                </div>
            )}
        </div>
        
        <div className="mt-8">
            <h2 className="text-xl font-semibold text-text border-b pb-2">Интересы</h2>
            <div className="flex flex-wrap gap-2 mt-4">
                {currentUser.interests.map(interest => (
                    <span key={interest} className="bg-primary-light text-primary font-semibold px-3 py-1 rounded-full text-sm">
                        {interest}
                    </span>
                ))}
                {currentUser.interests.length === 0 && <p className="text-subtle text-sm">Пользователь еще не добавил интересы.</p>}
            </div>
        </div>

        <div className="mt-8">
            <h2 className="text-xl font-semibold text-text border-b pb-2 mb-4">Отзывы</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {currentUser.reviews.map(review => (
                    <div key={review.id} className="bg-background/70 p-4 rounded-lg">
                        <div className="flex items-start">
                            <img src={review.reviewerAvatar} alt={review.reviewerName} className="w-10 h-10 rounded-full mr-4" />
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-bold text-text">{review.reviewerName}</p>
                                        <p className="text-xs text-subtle">о событии "{review.eventName}"</p>
                                    </div>
                                    <StarRating rating={review.rating} />
                                </div>
                                <p className="mt-2 text-text text-base italic">"{review.comment}"</p>
                            </div>
                        </div>
                    </div>
                ))}
                {currentUser.reviews.length === 0 && <p className="text-subtle text-sm">У этого пользователя пока нет отзывов.</p>}
            </div>
        </div>

        <div className="mt-8 border-t pt-6 space-y-4">
            <div className="flex items-center justify-between">
                <label htmlFor="user-switcher" className="font-semibold text-text">Активный пользователь (демо):</label>
                <select 
                    id="user-switcher"
                    value={currentUser.id} 
                    onChange={(e) => onSwitchUser(parseInt(e.target.value, 10))}
                    className="font-semibold text-text bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                    aria-label="Переключить пользователя"
                >
                    {allUsers.map(user => (
                        <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                </select>
            </div>
             <button
              onClick={() => onCreatePersonalChat(currentUser.id === 1 ? 2 : 1)} // Demo: always chat with user 1 or 2
              className="w-full py-2.5 px-4 rounded-lg font-semibold transition-colors duration-300 bg-primary text-white hover:bg-primary-hover"
            >
              Написать сообщение
            </button>
            <button 
                onClick={onLogout}
                className="w-full py-2.5 px-4 rounded-lg font-semibold transition-colors duration-300 text-red-600 bg-red-50 hover:bg-red-100">
              Выйти
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;