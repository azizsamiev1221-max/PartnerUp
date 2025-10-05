import React from 'react';
import { Event, User } from '../types';
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
  currentUser: User;
  onJoinEvent: (eventId: number) => void;
  onLeaveEvent: (eventId: number) => void;
}

const EventList: React.FC<EventListProps> = ({ events, currentUser, onJoinEvent, onLeaveEvent }) => {
  if (events.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-card rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-text">Событий не найдено</h3>
        <p className="mt-2 text-subtle">
          Здесь пока ничего нет. Попробуйте изменить фильтры или создайте свое собственное событие!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {events.map(event => (
        <EventCard 
            key={event.id} 
            event={event} 
            currentUser={currentUser} 
            onJoinEvent={onJoinEvent} 
            onLeaveEvent={onLeaveEvent}
        />
      ))}
    </div>
  );
};

export default EventList;