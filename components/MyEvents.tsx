
import React, { useState } from 'react';
import type { View } from '../App';
import { Event, User } from '../types';
import { UsersIcon } from './icons/UsersIcon';
import { ChatIcon } from './icons/ChatIcon';

interface MyEventsProps {
  allEvents: Event[];
  currentUser: User;
  users: User[];
  onLeaveEvent: (eventId: number) => void;
  onOpenReviewModal: (event: Event) => void;
  setCurrentView: (view: View) => void;
  onOpenCreateModal: () => void;
}

type Tab = 'attending' | 'created' | 'past';

const getTimeUntil = (dateString: string) => {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diffMs = eventDate.getTime() - now.getTime();
    if (diffMs <= 0) return null;

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (diffDays > 1) return `Начинается через ${diffDays} д.`;
    if (diffDays === 1) return `Начинается завтра`;
    if (diffHours > 0) return `Начинается через ${diffHours} ч.`;
    return 'Начинается скоро';
}


const MyEvents: React.FC<MyEventsProps> = ({ allEvents, currentUser, users, onLeaveEvent, onOpenReviewModal, setCurrentView, onOpenCreateModal }) => {
  const [activeTab, setActiveTab] = useState<Tab>('attending');
  const now = new Date();

  const futureEvents = allEvents.filter(e => new Date(e.dateTime) >= now).sort((a,b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
  const pastEvents = allEvents.filter(e => new Date(e.dateTime) < now).sort((a,b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

  const attendingEvents = futureEvents.filter(e => 
    e.participants.some(p => p.id === currentUser.id) && e.creator.id !== currentUser.id
  );
  
  const createdEvents = futureEvents.filter(e => e.creator.id === currentUser.id);

  const pastUserEvents = pastEvents.filter(e => e.participants.some(p => p.id === currentUser.id));

  const hasUserReviewedEvent = (eventId: number) => {
    return users.some(user => 
        user.reviews.some(review => review.eventId === eventId && review.reviewerId === currentUser.id)
    );
  };

  const renderTabs = () => {
    const tabs: { id: Tab, label: string }[] = [
        { id: 'attending', label: 'Я иду' },
        { id: 'created', label: 'Мои' },
        { id: 'past', label: 'Прошедшие' },
    ];

    return (
        <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                            activeTab === tab.id
                            ? 'border-primary text-primary'
                            : 'border-transparent text-subtle hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-base transition-colors`}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>
        </div>
    );
  };

  const renderContent = () => {
      switch(activeTab) {
          case 'attending':
              if (attendingEvents.length === 0) {
                  return <div className="text-center py-16 px-6">
                      <h3 className="text-xl font-semibold text-text">Вы пока не присоединились ни к одному событию.</h3>
                      <p className="mt-2 text-subtle">Пора найти что-то интересное!</p>
                      <button onClick={() => setCurrentView('dashboard')} className="mt-4 px-6 py-2.5 text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-primary-hover">Найти события</button>
                  </div>
              }
              return <div className="space-y-4">
                  {attendingEvents.map(event => (
                      <div key={event.id} className="bg-card p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                           <div>
                                <p className="font-bold text-text">{event.title}</p>
                                <p className="text-sm text-subtle">{new Date(event.dateTime).toLocaleString('ru-RU', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                                {getTimeUntil(event.dateTime) && <p className="text-sm font-semibold text-secondary mt-1">{getTimeUntil(event.dateTime)}</p>}
                           </div>
                           <div className="flex items-center gap-2 flex-shrink-0">
                                <button onClick={() => setCurrentView('chats')} className="px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 bg-primary-light text-primary hover:bg-primary/30">
                                   <ChatIcon className="w-5 h-5"/> Чат события
                                </button>
                                <button onClick={() => onLeaveEvent(event.id)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Покинуть</button>
                           </div>
                      </div>
                  ))}
              </div>
          case 'created':
               if (createdEvents.length === 0) {
                  return <div className="text-center py-16 px-6">
                      <h3 className="text-xl font-semibold text-text">Вы еще не организовали ни одного события.</h3>
                      <p className="mt-2 text-subtle">Попробуйте, это просто!</p>
                      <button onClick={onOpenCreateModal} className="mt-4 px-6 py-2.5 text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-primary-hover">Создать событие</button>
                  </div>
              }
              return <div className="space-y-4">
                  {createdEvents.map(event => (
                      <div key={event.id} className="bg-card p-4 rounded-lg shadow-sm">
                           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                    <p className="font-bold text-text">{event.title}</p>
                                    <p className="text-sm text-subtle">{new Date(event.dateTime).toLocaleString('ru-RU', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">
                                   <UsersIcon className="w-5 h-5"/> Участники: {event.participants.length} / {event.participantsNeeded}
                                </div>
                           </div>
                           <div className="mt-4 pt-4 border-t flex flex-wrap items-center gap-2">
                                <button onClick={() => setCurrentView('chats')} className="px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 bg-primary text-white hover:bg-primary-hover">
                                   <ChatIcon className="w-5 h-5"/> Чат события
                                </button>
                                <button disabled className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md disabled:opacity-60 cursor-not-allowed">Редактировать</button>
                                <button disabled className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md disabled:opacity-60 cursor-not-allowed">Участники</button>
                                <button disabled className="px-3 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-md disabled:opacity-60 cursor-not-allowed">Отменить</button>
                           </div>
                      </div>
                  ))}
              </div>
          case 'past':
               if (pastUserEvents.length === 0) {
                  return <div className="text-center py-16 px-6">
                      <h3 className="text-xl font-semibold text-text">Ваша история событий начнется здесь</h3>
                      <p className="mt-2 text-subtle">После вашего первого мероприятия оно появится в этом списке.</p>
                  </div>
              }
              return <div className="space-y-4">
                  {pastUserEvents.map(event => {
                       const reviewed = hasUserReviewedEvent(event.id);
                       return (
                          <div key={event.id} className="bg-card p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                              <div>
                                  <p className="font-semibold text-text">{event.title}</p>
                                  <p className="text-sm text-subtle">{new Date(event.dateTime).toLocaleDateString('ru-RU')}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                   <button disabled className="px-4 py-2 text-sm font-medium rounded-md transition-colors bg-gray-200 text-gray-500 cursor-not-allowed">Фотоотчет</button>
                                   <button
                                      onClick={() => onOpenReviewModal(event)}
                                      disabled={reviewed}
                                      className="px-4 py-2 text-sm font-medium rounded-md transition-colors disabled:bg-green-100 disabled:text-green-700 disabled:cursor-not-allowed bg-secondary text-white hover:bg-green-600"
                                  >
                                      {reviewed ? 'Отзыв оставлен' : 'Оставить отзыв'}
                                  </button>
                              </div>
                          </div>
                       );
                  })}
              </div>
          default:
              return null;
      }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text">Мои события</h1>
      </div>
      {renderTabs()}
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  );
};

export default MyEvents;
