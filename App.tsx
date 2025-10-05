
import React, { useState, useMemo } from 'react';
import { Event, User, Review, Chat, Message, Expense } from './types';
import { INITIAL_EVENTS, MOCK_USERS, MOCK_CHATS } from './constants';
import Header from './components/Header';
import CreateEventForm from './components/CreateEventForm';
import Modal from './components/Modal';
import Navigation from './components/Navigation';
import MyEvents from './components/MyEvents';
import ProfilePage from './components/ProfilePage';
import ChatsPage from './components/ChatsPage';
import ExploreView from './components/ExploreView';
import AuthModal from './components/AuthModal';
import OnboardingModal from './components/OnboardingModal';
import ReviewModal from './components/ReviewModal';
import AddExpenseModal from './components/AddExpenseModal';
import Dashboard from './components/Dashboard';

export type View = 'dashboard' | 'map' | 'my-events' | 'chats' | 'profile';

const App: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const currentUser = useMemo(() => users.find(u => u.id === currentUserId) || null, [users, currentUserId]);

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [reviewModalEvent, setReviewModalEvent] = useState<Event | null>(null);
  const [addExpenseChatId, setAddExpenseChatId] = useState<number | null>(null);


  const handleLogin = (userData: { name: string, city?: string }) => {
    // Simulate finding or creating a user. For this demo, let's create one.
    // If city is Tashkent, let's log in as Maria for a better demo.
    if (userData.city?.toLowerCase() === 'ташкент') {
        const tashkentUser = users.find(u => u.name === 'Мария');
        if (tashkentUser) {
            setCurrentUserId(tashkentUser.id);
            setShowOnboarding(false);
            return;
        }
    }

    const newUser: User = {
      id: Date.now(),
      name: userData.name,
      avatar: `https://picsum.photos/seed/${userData.name}/40/40`,
      city: userData.city || 'Ташкент',
      interests: [],
      reviews: [],
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    setShowOnboarding(true); 
  };

  const handleOnboardingComplete = (updatedUser: User) => {
    setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
    setShowOnboarding(false);
    console.log("Onboarding complete for:", updatedUser);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setShowOnboarding(false);
    setCurrentView('dashboard');
  };

  const handleCreateEvent = (newEventData: Omit<Event, 'id' | 'creator' | 'participants'>) => {
    if (!currentUser) return;
    const eventId = Date.now();
    // FIX: Removed 'coordinates' property as it does not exist on the Event type.
    // Latitude and longitude are now provided by the CreateEventForm.
    const newEvent: Event = {
      ...newEventData,
      id: eventId,
      creator: currentUser,
      participants: [currentUser],
    };
    setEvents([newEvent, ...events]);
    
    // Create a corresponding group chat for the event
    const newChat: Chat = {
      id: Date.now() + 1,
      type: 'group',
      participantIds: [currentUser.id],
      messages: [],
      eventId: eventId,
    };
    setChats(prev => [...prev, newChat]);

    setIsModalOpen(false);
    setCurrentView('my-events');
  };

  const handleJoinEvent = (eventId: number) => {
    if (!currentUser) return;
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId && event.participants.length < event.participantsNeeded) {
          const isAlreadyParticipant = event.participants.some(p => p.id === currentUser.id);
          if (!isAlreadyParticipant) {
             setChats(prevChats => prevChats.map(chat =>
              chat.eventId === eventId
                ? { ...chat, participantIds: [...chat.participantIds, currentUser.id] }
                : chat
            ));
            return { ...event, participants: [...event.participants, currentUser] };
          }
        }
        return event;
      })
    );
  };
  
  const handleLeaveEvent = (eventId: number) => {
    if (!currentUser) return;
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId && event.creator.id !== currentUser.id) {
          setChats(prevChats => prevChats.map(chat =>
            chat.eventId === eventId
              ? { ...chat, participantIds: chat.participantIds.filter(id => id !== currentUser.id) }
              : chat
          ));
          return {
            ...event,
            participants: event.participants.filter(p => p.id !== currentUser.id)
          };
        }
        return event;
      })
    );
  };

  const handleSendMessage = (chatId: number, text: string) => {
      if (!currentUser || !text.trim()) return;

      const newMessage: Message = {
          id: Date.now(),
          senderId: currentUser.id,
          text: text.trim(),
          timestamp: new Date().toISOString(),
          status: 'sent'
      };

      setChats(prevChats =>
          prevChats.map(chat =>
              chat.id === chatId
                  ? { ...chat, messages: [...chat.messages, newMessage] }
                  : chat
          )
      );
  };
  
  const handleCreatePersonalChat = (otherUserId: number) => {
    if (!currentUser || currentUser.id === otherUserId) return;
    // Check if a chat already exists
    const existingChat = chats.find(chat => 
      chat.type === 'personal' && 
      chat.participantIds.includes(currentUser.id) &&
      chat.participantIds.includes(otherUserId)
    );

    if (!existingChat) {
      const newChat: Chat = {
        id: Date.now(),
        type: 'personal',
        participantIds: [currentUser.id, otherUserId],
        messages: [],
      };
      setChats(prev => [newChat, ...prev]);
    }
    setCurrentView('chats');
    // In a real app, we would also set the active chat ID here
  };
  
  const handleSubmitReview = (
    eventId: number, 
    eventName: string,
    reviewsData: { revieweeId: number; rating: number; comment: string }[]
  ) => {
      if (!currentUser) return;

      setUsers(prevUsers => {
          const newUsers = [...prevUsers];
          reviewsData.forEach(review => {
              const revieweeIndex = newUsers.findIndex(u => u.id === review.revieweeId);
              if (revieweeIndex !== -1) {
                  const newReview: Review = {
                      id: Date.now() + Math.random(),
                      eventId,
                      eventName,
                      reviewerId: currentUser.id,
                      reviewerName: currentUser.name,
                      reviewerAvatar: currentUser.avatar,
                      rating: review.rating,
                      comment: review.comment,
                  };
                  const updatedReviewee = {
                      ...newUsers[revieweeIndex],
                      reviews: [...newUsers[revieweeIndex].reviews, newReview]
                  };
                  newUsers[revieweeIndex] = updatedReviewee;
              }
          });
          return newUsers;
      });
      setReviewModalEvent(null);
  };

  const handleAddExpense = (chatId: number, description: string, amount: number) => {
    setChats(prevChats => prevChats.map(chat => {
        if (chat.id === chatId) {
            const newExpense: Expense = {
                id: Date.now(),
                description,
                amount,
                paidByUserIds: []
            };
            return {
                ...chat,
                expenses: [...(chat.expenses || []), newExpense]
            };
        }
        return chat;
    }));
    setAddExpenseChatId(null);
  };

  const handlePayExpense = (chatId: number, expenseId: number) => {
      if (!currentUser) return;
      setChats(prevChats => prevChats.map(chat => {
          if (chat.id === chatId) {
              const updatedExpenses = (chat.expenses || []).map(expense => {
                  if (expense.id === expenseId && !expense.paidByUserIds.includes(currentUser.id)) {
                      return {
                          ...expense,
                          paidByUserIds: [...expense.paidByUserIds, currentUser.id]
                      };
                  }
                  return expense;
              });
              return { ...chat, expenses: updatedExpenses };
          }
          return chat;
      }));
  };


  const eventsForCity = useMemo(() => {
    if (!currentUser?.city) return [];
    return events.filter(event => 
        event.location.toLowerCase().includes(currentUser.city.toLowerCase())
    );
  }, [events, currentUser]);
  
  const handleSwitchUser = (userId: number) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUserId(user.id);
      setShowOnboarding(false);
    }
  };

  const renderContent = () => {
    if (!currentUser) return <AuthModal onLogin={handleLogin} />;
    if (showOnboarding) return <OnboardingModal user={currentUser} onSubmit={handleOnboardingComplete} />;

    switch(currentView) {
      case 'dashboard':
        return <Dashboard
                  events={eventsForCity}
                  currentUser={currentUser}
                  allUsers={users}
                  onJoinEvent={handleJoinEvent}
                  onLeaveEvent={handleLeaveEvent}
                  onCreatePersonalChat={handleCreatePersonalChat}
                  setCurrentView={setCurrentView}
                />;
      case 'map':
        return <ExploreView 
                  events={eventsForCity}
                  currentUser={currentUser}
                />;
      case 'my-events':
        return <MyEvents 
                  allEvents={events}
                  currentUser={currentUser}
                  users={users}
                  onLeaveEvent={handleLeaveEvent}
                  onOpenReviewModal={setReviewModalEvent}
                  setCurrentView={setCurrentView}
                  onOpenCreateModal={() => setIsModalOpen(true)}
                />;
      case 'chats':
        return <ChatsPage
                  allChats={chats}
                  allEvents={events}
                  currentUser={currentUser}
                  allUsers={users}
                  onSendMessage={handleSendMessage}
                  onOpenAddExpenseModal={setAddExpenseChatId}
                  onPayExpense={handlePayExpense}
                />;
      case 'profile':
        return <ProfilePage 
                  currentUser={currentUser}
                  allUsers={users}
                  onSwitchUser={handleSwitchUser}
                  onLogout={handleLogout}
                  onCreatePersonalChat={handleCreatePersonalChat}
                />;
      default:
        return <Dashboard
                  events={eventsForCity}
                  currentUser={currentUser}
                  allUsers={users}
                  onJoinEvent={handleJoinEvent}
                  onLeaveEvent={handleLeaveEvent}
                  onCreatePersonalChat={handleCreatePersonalChat}
                  setCurrentView={setCurrentView}
                />;
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {!currentUser || showOnboarding ? (
        renderContent()
      ) : (
        <>
          <Header />
          <main className="container mx-auto p-4 md:p-6">
            {renderContent()}
          </main>

          <Navigation 
            currentView={currentView} 
            setCurrentView={setCurrentView} 
            onOpenCreateModal={() => setIsModalOpen(true)}
          />

          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
            <CreateEventForm
              onSubmit={handleCreateEvent}
              onClose={() => setIsModalOpen(false)}
            />
          </Modal>

          {reviewModalEvent && (
            <ReviewModal
              event={reviewModalEvent}
              currentUser={currentUser}
              onClose={() => setReviewModalEvent(null)}
              onSubmit={handleSubmitReview}
            />
          )}

          {addExpenseChatId && (
            <AddExpenseModal
                chatId={addExpenseChatId}
                onClose={() => setAddExpenseChatId(null)}
                onSubmit={handleAddExpense}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
