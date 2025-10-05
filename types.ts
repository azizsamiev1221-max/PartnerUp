export type SkillLevel = 'Любой' | 'Новичок' | 'Средний' | 'Продвинутый';

export type Category = 'Спорт' | 'Настольные игры' | 'Хобби' | 'Прогулки' | 'Культура' | 'Другое' | 'Походы' | 'IT' | 'Образование' | 'Бег';

export interface Review {
  id: number;
  eventId: number;
  eventName: string;
  reviewerId: number;
  reviewerName: string;
  reviewerAvatar: string;
  rating: number; // 1 to 5
  comment: string;
}

export interface User {
  id: number;
  name: string;
  avatar: string;
  city: string;
  interests: string[];
  reviews: Review[];
}

export interface Event {
  id: number;
  title: string;
  category: Category;
  location: string;
  dateTime: string;
  participantsNeeded: number;
  skillLevel: SkillLevel;
  description: string;
  creator: User;
  participants: User[];
  latitude: number;
  longitude: number;
}

// Chat System Types
export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
  status: MessageStatus;
}

export interface Expense {
  id: number;
  description: string;
  amount: number;
  paidByUserIds: number[];
}

export interface Chat {
  id: number;
  type: 'group' | 'personal';
  participantIds: number[];
  messages: Message[];
  eventId?: number; // Link to an event for group chats
  pinnedMessage?: string;
  expenses?: Expense[];
}