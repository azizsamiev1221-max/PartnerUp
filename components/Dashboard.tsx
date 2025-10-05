
import React, { useMemo } from 'react';
import { Event, User } from '../types';
import EventCard from './EventCard';
import EventList from './EventList';
import MapView from './MapView';
import { ChatIcon } from './icons/ChatIcon';
import type { View } from '../App';
import { ExpandIcon } from './icons/ExpandIcon';

interface DashboardProps {
  events: Event[];
  currentUser: User;
  allUsers: User[];
  onJoinEvent: (eventId: number) => void;
  onLeaveEvent: (eventId: number) => void;
  onCreatePersonalChat: (userId: number) => void;
  setCurrentView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ events, currentUser, allUsers, onJoinEvent, onLeaveEvent, onCreatePersonalChat, setCurrentView }) => {

  const recommendedEvents = useMemo(() => {
    if (!currentUser.interests) return [];
    const userInterests = currentUser.interests.map(i => i.replace('#', ''));
    return events
      .filter(event => 
        !event.participants.some(p => p.id === currentUser.id) &&
        userInterests.includes(event.category)
      )
      .slice(0, 5);
  }, [events, currentUser]);

  const newFaces = useMemo(() => {
      return allUsers.filter(u => u.id !== currentUser.id && u.city === currentUser.city).slice(0, 5);
  }, [allUsers, currentUser]);

  return (
    <div className="space-y-12">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-text">Привет, {currentUser.name}!</h1>
        <p className="text-subtle mt-1">Вот что происходит в городе {currentUser.city} сегодня.</p>
      </div>

      {/* Recommended Events */}
      {recommendedEvents.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold text-text mb-4">Специально для вас</h2>
          <div className="flex space-x-6 overflow-x-auto pb-4 -mb-4">
            {recommendedEvents.map(event => (
              <div key={event.id} className="w-80 md:w-96 flex-shrink-0">
                <EventCard event={event} currentUser={currentUser} onJoinEvent={onJoinEvent} onLeaveEvent={onLeaveEvent} />
              </div>
            ))}
             <div className="flex-shrink-0 w-4"></div>
          </div>
        </section>
      )}

      {/* Map & New Faces */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 relative">
            <h2 className="text-2xl font-semibold text-text mb-4">Что происходит рядом?</h2>
            <MapView events={events} currentUser={currentUser} />
            <button 
                onClick={() => setCurrentView('map')}
                className="absolute top-14 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                aria-label="Открыть карту на весь экран"
            >
                <ExpandIcon className="w-5 h-5 text-text" />
            </button>
        </section>
        <aside>
            <h2 className="text-2xl font-semibold text-text mb-4">Новые лица</h2>
            <div className="bg-card p-4 rounded-lg shadow-sm space-y-3">
                {newFaces.map(user => (
                    <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                            <div className="overflow-hidden">
                                <p className="font-bold text-text truncate">{user.name}</p>
                                <p className="text-sm text-subtle truncate">{user.interests.slice(0, 2).join(', ')}</p>
                            </div>
                        </div>
                        <button onClick={() => onCreatePersonalChat(user.id)} className="p-2 rounded-full hover:bg-primary-light flex-shrink-0 ml-2" aria-label={`Написать сообщение ${user.name}`}>
                            <ChatIcon className="w-6 h-6 text-primary" />
                        </button>
                    </div>
                ))}
                 {newFaces.length === 0 && <p className="text-subtle text-sm text-center py-4">В вашем городе пока нет других пользователей.</p>}
            </div>
        </aside>
      </div>

      {/* Main Event Feed */}
      <section>
        <h2 className="text-2xl font-semibold text-text mb-4">Лента событий в {currentUser.city}</h2>
        <EventList events={events} currentUser={currentUser} onJoinEvent={onJoinEvent} onLeaveEvent={onLeaveEvent} />
      </section>
    </div>
  );
};

export default Dashboard;
