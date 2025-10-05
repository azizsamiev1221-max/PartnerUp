import React from 'react';
import { Event, User } from '../types';
import { CalendarIcon } from './icons/CalendarIcon';
import { MapPinIcon } from './icons/MapPinIcon';
import { UsersIcon } from './icons/UsersIcon';

interface EventCardProps {
  event: Event;
  currentUser: User;
  onJoinEvent: (eventId: number) => void;
  onLeaveEvent: (eventId: number) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, currentUser, onJoinEvent, onLeaveEvent }) => {
  const isFull = event.participants.length >= event.participantsNeeded;
  const isParticipant = event.participants.some(p => p.id === currentUser.id);
  const isCreator = event.creator.id === currentUser.id;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderJoinButton = () => {
    if (isCreator) {
      return (
        <button disabled className="w-full py-2.5 px-4 rounded-lg font-semibold bg-primary-light text-primary cursor-not-allowed">
          Вы организатор
        </button>
      );
    }
    if (isParticipant) {
      return (
        <button
          onClick={() => onLeaveEvent(event.id)}
          className="w-full py-2.5 px-4 rounded-lg font-semibold transition-colors duration-300 bg-gray-200 text-gray-700 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
        >
          Покинуть событие
        </button>
      );
    }
    if (isFull) {
      return (
        <button disabled className="w-full py-2.5 px-4 rounded-lg font-semibold bg-gray-200 text-gray-500 cursor-not-allowed">
          Мест нет
        </button>
      );
    }
    return (
      <button
        onClick={() => onJoinEvent(event.id)}
        className="w-full py-2.5 px-4 rounded-lg font-semibold transition-colors duration-300 bg-secondary text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
      >
        Присоединиться
      </button>
    );
  };

  return (
    <div className="bg-card rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start">
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${event.category === 'Спорт' ? 'bg-blue-100 text-blue-800' : event.category === 'Настольные игры' ? 'bg-green-100 text-green-800' : event.category === 'Хобби' ? 'bg-purple-100 text-purple-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {event.category}
            </span>
            <div className="flex items-center text-sm text-subtle">
                <UsersIcon className="w-4 h-4 mr-1"/>
                <span>{event.participants.length} / {event.participantsNeeded}</span>
            </div>
        </div>
        <h3 className="mt-4 text-xl font-bold text-text">{event.title}</h3>
        <p className="mt-2 text-subtle text-base h-12 overflow-hidden">{event.description}</p>
        
        <div className="mt-6 border-t border-gray-100 pt-4 space-y-3 text-sm text-subtle">
            <div className="flex items-center">
                <CalendarIcon className="w-5 h-5 mr-3 text-primary-light" />
                <span>{formatDate(event.dateTime)}</span>
            </div>
            <div className="flex items-center">
                <MapPinIcon className="w-5 h-5 mr-3 text-primary-light" />
                <span>{event.location}</span>
            </div>
             <div className="flex items-center">
                <img src={event.creator.avatar} alt={event.creator.name} className="w-6 h-6 rounded-full mr-3" />
                <span>Организатор: {event.creator.name}</span>
            </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        {renderJoinButton()}
      </div>
    </div>
  );
};

export default EventCard;