import React, { useState } from 'react';
import { Event, SkillLevel, Category } from '../types';
import { CATEGORIES, SKILL_LEVELS } from '../constants';

// FIX: Removed 'coordinates' from Omit as it's not a property of Event.
interface CreateEventFormProps {
  onSubmit: (newEvent: Omit<Event, 'id' | 'participants' | 'creator'>) => void;
  onClose: () => void;
}

const CreateEventForm: React.FC<CreateEventFormProps> = ({ onSubmit, onClose }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Спорт');
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [participantsNeeded, setParticipantsNeeded] = useState(2);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('Любой');
  const [description, setDescription] = useState('');

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !dateTime) {
        alert('Пожалуйста, заполните все обязательные поля.');
        return;
    }
    // FIX: Add placeholder latitude and longitude as they are required by the Event type.
    // In a real app, this would come from a map picker or geocoding service.
    onSubmit({
      title,
      category,
      location,
      dateTime: new Date(dateTime).toISOString(),
      participantsNeeded,
      skillLevel,
      description,
      latitude: 55.75 + (Math.random() - 0.5) * 0.2,
      longitude: 37.62 + (Math.random() - 0.5) * 0.4,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-text">Создать новое событие</h2>
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-subtle">Название</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
          required
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-subtle">Категория</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        >
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-subtle">Местоположение</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
          placeholder="Выберите точку на карте (симуляция)"
          required
        />
      </div>

      <div>
        <label htmlFor="dateTime" className="block text-sm font-medium text-subtle">Дата и время</label>
        <input
          id="dateTime"
          type="datetime-local"
          min={getMinDateTime()}
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
          required
        />
      </div>

       <div>
        <label htmlFor="participants" className="block text-sm font-medium text-subtle">Количество участников (включая вас)</label>
        <input
          id="participants"
          type="number"
          min="2"
          value={participantsNeeded}
          onChange={(e) => setParticipantsNeeded(parseInt(e.target.value, 10))}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="skillLevel" className="block text-sm font-medium text-subtle">Требуемый уровень</label>
        <select
          id="skillLevel"
          value={skillLevel}
          onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        >
          {SKILL_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-subtle">Описание</label>
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        />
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
          Опубликовать событие
        </button>
      </div>
    </form>
  );
};

export default CreateEventForm;
