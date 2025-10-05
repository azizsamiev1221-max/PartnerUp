import React from 'react';
import { StarIcon } from './icons/StarIcon';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange, size = 'md' }) => {
  const stars = [1, 2, 3, 4, 5];
  const isInteractive = !!onRatingChange;

  const sizeClasses = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6'
  }

  return (
    <div className={`flex items-center ${isInteractive ? 'cursor-pointer' : ''}`}>
      {stars.map((starValue) => (
        <button
          key={starValue}
          type="button"
          disabled={!isInteractive}
          onClick={isInteractive ? () => onRatingChange(starValue) : undefined}
          onMouseOver={isInteractive ? (e) => {
            const parent = e.currentTarget.parentElement;
            if (parent) {
                Array.from(parent.children).forEach((child, index) => {
                    child.classList.toggle('text-yellow-400', index < starValue);
                    child.classList.toggle('text-gray-300', index >= starValue);
                })
            }
          } : undefined}
          onMouseOut={isInteractive ? (e) => {
             const parent = e.currentTarget.parentElement;
             if (parent) {
                Array.from(parent.children).forEach((child, index) => {
                    child.classList.toggle('text-yellow-400', index < rating);
                    child.classList.toggle('text-gray-300', index >= rating);
                })
             }
          }: undefined}
          className={`transition-colors ${sizeClasses[size]} ${starValue <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          aria-label={`Rate ${starValue} star${starValue > 1 ? 's' : ''}`}
        >
          <StarIcon isFilled={starValue <= rating} />
        </button>
      ))}
    </div>
  );
};

export default StarRating;