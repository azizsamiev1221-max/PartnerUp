import React, { useState } from 'react';
import { Event, User } from '../types';
import Modal from './Modal';
import StarRating from './StarRating';

interface ReviewModalProps {
  event: Event;
  currentUser: User;
  onClose: () => void;
  onSubmit: (eventId: number, eventName: string, reviewsData: { revieweeId: number; rating: number; comment: string }[]) => void;
}

type ReviewState = {
    [key: number]: {
        rating: number;
        comment: string;
    }
}

const ReviewModal: React.FC<ReviewModalProps> = ({ event, currentUser, onClose, onSubmit }) => {
  const [reviews, setReviews] = useState<ReviewState>({});
  
  const participantsToReview = event.participants.filter(p => p.id !== currentUser.id);

  const handleRatingChange = (userId: number, rating: number) => {
      setReviews(prev => ({
          ...prev,
          [userId]: { ...prev[userId], rating }
      }));
  };

  const handleCommentChange = (userId: number, comment: string) => {
      setReviews(prev => ({
          ...prev,
          [userId]: { ...prev[userId], comment }
      }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reviewsData = Object.entries(reviews)
        .filter(([_, review]) => review.rating > 0)
        .map(([userId, review]) => ({
            revieweeId: parseInt(userId, 10),
            rating: review.rating,
            comment: review.comment || 'Без комментария',
        }));

    if (reviewsData.length === 0) {
        alert("Пожалуйста, оставьте хотя бы один рейтинг.");
        return;
    }
    
    onSubmit(event.id, event.title, reviewsData);
  }

  return (
    <Modal isOpen={true} onClose={onClose}>
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-text">Оставить отзывы о событии</h2>
            <p className="text-subtle">Пожалуйста, оцените участников события: <span className="font-semibold text-text">"{event.title}"</span></p>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                {participantsToReview.map(participant => (
                    <div key={participant.id} className="bg-background p-4 rounded-lg">
                        <div className="flex items-center mb-3">
                            <img src={participant.avatar} alt={participant.name} className="w-12 h-12 rounded-full mr-4" />
                            <div className="flex-1">
                                <p className="font-bold text-text">{participant.name}</p>
                                <StarRating 
                                    rating={reviews[participant.id]?.rating || 0}
                                    onRatingChange={(rating) => handleRatingChange(participant.id, rating)}
                                />
                            </div>
                        </div>
                         <textarea
                            rows={2}
                            value={reviews[participant.id]?.comment || ''}
                            onChange={(e) => handleCommentChange(participant.id, e.target.value)}
                            placeholder="Ваш комментарий (необязательно)..."
                            className="mt-1 block w-full px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                    </div>
                ))}
            </div>

            <div className="flex justify-end gap-4 pt-4">
                <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-transparent rounded-md hover:bg-gray-200"
                >
                Отмена
                </button>
                <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-primary-hover"
                >
                Отправить отзывы
                </button>
            </div>
        </form>
    </Modal>
  );
};

export default ReviewModal;