import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Chat, User, Event, Message, MessageStatus } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { SendIcon } from './icons/SendIcon';
import { PinIcon } from './icons/PinIcon';
import { CheckIcon } from './icons/CheckIcon';
import { PriceTagIcon } from './icons/PriceTagIcon';
import SharedExpenses from './SharedExpenses';

interface ChatsPageProps {
  allChats: Chat[];
  allEvents: Event[];
  currentUser: User;
  allUsers: User[];
  onSendMessage: (chatId: number, text: string) => void;
  onOpenAddExpenseModal: (chatId: number) => void;
  onPayExpense: (chatId: number, expenseId: number) => void;
}

const getChatInfo = (chat: Chat, currentUser: User, allUsers: User[], allEvents: Event[]) => {
  if (chat.type === 'group') {
    const event = allEvents.find(e => e.id === chat.eventId);
    return {
      name: event?.title || 'Групповой чат',
      avatar: 'https://placehold.co/40x40/4f46e5/ffffff?text=E', // Placeholder
      event: event
    };
  } else {
    const otherUserId = chat.participantIds.find(id => id !== currentUser.id);
    const otherUser = allUsers.find(u => u.id === otherUserId);
    return {
      name: otherUser?.name || 'Пользователь',
      avatar: otherUser?.avatar || 'https://placehold.co/40x40',
      event: undefined
    };
  }
};

const ChatListItem: React.FC<{ chat: Chat; currentUser: User; allUsers: User[]; allEvents: Event[]; onSelectChat: (chatId: number) => void }> = ({ chat, currentUser, allUsers, allEvents, onSelectChat }) => {
    const { name, avatar } = getChatInfo(chat, currentUser, allUsers, allEvents);
    const lastMessage = chat.messages[chat.messages.length - 1];

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <li
            onClick={() => onSelectChat(chat.id)}
            className="flex items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
        >
            <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
            <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center">
                    <p className="font-bold text-text truncate">{name}</p>
                    {lastMessage && <p className="text-xs text-subtle flex-shrink-0 ml-2">{formatTimestamp(lastMessage.timestamp)}</p>}
                </div>
                <div className="flex justify-between items-start">
                    <p className="text-sm text-subtle truncate pr-2">
                        {lastMessage ? lastMessage.text : 'Нет сообщений'}
                    </p>
                    <span className="flex-shrink-0 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        {Math.floor(Math.random() * 3) + 1}
                    </span>
                </div>
            </div>
        </li>
    );
};

const MessageBubble: React.FC<{ message: Message; sender: User | undefined; isCurrentUser: boolean }> = ({ message, sender, isCurrentUser }) => {
    const alignment = isCurrentUser ? 'justify-end' : 'justify-start';
    const bubbleColor = isCurrentUser ? 'bg-primary text-white' : 'bg-gray-200 text-text';
    const senderName = !isCurrentUser && sender ? sender.name : '';
    
    const statusIcon = (status: MessageStatus) => {
        switch(status) {
            case 'sent': return <CheckIcon className="w-4 h-4" />;
            case 'delivered': return <><CheckIcon className="w-4 h-4 -mr-2" /><CheckIcon className="w-4 h-4" /></>;
            case 'read': return <><CheckIcon className="w-4 h-4 -mr-2 text-blue-400" /><CheckIcon className="w-4 h-4 text-blue-400" /></>;
            default: return null;
        }
    };
    
    return (
        <div className={`flex items-end gap-2 ${alignment}`}>
            {!isCurrentUser && sender && <img src={sender.avatar} alt={sender.name} className="w-8 h-8 rounded-full self-start"/>}
            <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${bubbleColor} ${isCurrentUser ? 'rounded-br-md' : 'rounded-bl-md'}`}>
                 {!isCurrentUser && sender && <p className="font-bold text-sm mb-1 text-primary">{senderName}</p>}
                <p className="text-base">{message.text}</p>
                <div className="flex justify-end items-center mt-1">
                    <span className={`text-xs ${isCurrentUser ? 'text-primary-light/70' : 'text-subtle'}`}>
                        {new Date(message.timestamp).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isCurrentUser && <span className="ml-1.5">{statusIcon(message.status)}</span>}
                </div>
            </div>
        </div>
    );
}

const ChatView: React.FC<{ chat: Chat; currentUser: User; allUsers: User[]; allEvents: Event[]; onSendMessage: (chatId: number, text: string) => void; onBack: () => void; onOpenAddExpenseModal: (chatId: number) => void; onPayExpense: (chatId: number, expenseId: number) => void; }> = ({ chat, currentUser, allUsers, allEvents, onSendMessage, onBack, onOpenAddExpenseModal, onPayExpense }) => {
    const { name, event } = getChatInfo(chat, currentUser, allUsers, allEvents);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const isCreator = event?.creator.id === currentUser.id;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [chat.messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSendMessage(chat.id, newMessage);
        setNewMessage('');
    }

    return (
        <div className="h-full flex flex-col bg-background rounded-lg shadow-inner">
            {/* Header */}
            <header className="flex items-center p-3 border-b bg-card rounded-t-lg">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100 mr-2">
                    <ArrowLeftIcon className="w-6 h-6 text-text" />
                </button>
                <h2 className="text-lg font-bold text-text flex-1 truncate">{name}</h2>
                {isCreator && (
                    <button onClick={() => onOpenAddExpenseModal(chat.id)} className="p-2 rounded-full hover:bg-gray-100 ml-2" aria-label="Добавить расход">
                        <PriceTagIcon className="w-6 h-6 text-primary" />
                    </button>
                )}
            </header>

            {/* Pinned Message */}
            {chat.pinnedMessage && (
                <div className="p-3 bg-primary-light/50 border-b border-primary-light">
                    <div className="flex items-center gap-2 text-sm text-primary">
                        <PinIcon className="w-4 h-4 flex-shrink-0" />
                        <p className="font-semibold truncate">{chat.pinnedMessage}</p>
                    </div>
                </div>
            )}
            
            {/* Shared Expenses */}
            {chat.expenses && chat.expenses.length > 0 && event && (
                <SharedExpenses
                    chat={chat}
                    event={event}
                    currentUser={currentUser}
                    allUsers={allUsers}
                    onPayExpense={onPayExpense}
                />
            )}

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {chat.messages.map(msg => {
                    const sender = allUsers.find(u => u.id === msg.senderId);
                    return (
                        <MessageBubble 
                            key={msg.id}
                            message={msg}
                            sender={sender}
                            isCurrentUser={msg.senderId === currentUser.id}
                        />
                    )
                })}
                 <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <footer className="p-3 bg-card border-t rounded-b-lg">
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <button type="button" className="p-2 rounded-full hover:bg-gray-100">
                        <PaperclipIcon className="w-6 h-6 text-subtle" />
                    </button>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Написать сообщение..."
                        className="flex-1 px-4 py-2 bg-gray-100 rounded-full border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-light"
                    />
                    <button type="submit" className="p-2 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors disabled:bg-gray-300" disabled={!newMessage.trim()}>
                        <SendIcon className="w-6 h-6" />
                    </button>
                </form>
            </footer>
        </div>
    )
}

const ChatsPage: React.FC<ChatsPageProps> = ({ allChats, allEvents, currentUser, allUsers, onSendMessage, onOpenAddExpenseModal, onPayExpense }) => {
  const [activeChatId, setActiveChatId] = useState<number | null>(null);

  const userChats = useMemo(() => {
    return allChats
        .filter(chat => chat.participantIds.includes(currentUser.id))
        .sort((a, b) => {
            const lastMsgA = a.messages[a.messages.length - 1];
            const lastMsgB = b.messages[b.messages.length - 1];
            if (!lastMsgA) return 1;
            if (!lastMsgB) return -1;
            return new Date(lastMsgB.timestamp).getTime() - new Date(lastMsgA.timestamp).getTime();
        });
  }, [allChats, currentUser.id]);

  const activeChat = useMemo(() => {
    return userChats.find(c => c.id === activeChatId) || null;
  }, [userChats, activeChatId]);

  if (activeChat) {
    return <ChatView 
        chat={activeChat}
        currentUser={currentUser}
        allUsers={allUsers}
        allEvents={allEvents}
        onSendMessage={onSendMessage}
        onBack={() => setActiveChatId(null)}
        onOpenAddExpenseModal={onOpenAddExpenseModal}
        onPayExpense={onPayExpense}
    />
  }

  return (
    <div className="bg-card rounded-lg shadow-sm overflow-hidden">
        <header className="p-4 border-b">
            <h1 className="text-2xl font-bold text-text">Чаты</h1>
        </header>
        {userChats.length > 0 ? (
            <ul className="divide-y">
                {userChats.map(chat => (
                    <ChatListItem
                        key={chat.id}
                        chat={chat}
                        currentUser={currentUser}
                        allUsers={allUsers}
                        allEvents={allEvents}
                        onSelectChat={setActiveChatId}
                    />
                ))}
            </ul>
        ) : (
             <div className="text-center py-16 px-6">
                <h3 className="text-xl font-semibold text-text">Нет активных чатов</h3>
                <p className="mt-2 text-subtle">
                    Присоединяйтесь к событиям, чтобы начать общение с участниками.
                </p>
            </div>
        )}
    </div>
  );
};

export default ChatsPage;