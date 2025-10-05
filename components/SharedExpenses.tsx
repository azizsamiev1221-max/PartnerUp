import React from 'react';
import { Chat, Event, User } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface SharedExpensesProps {
    chat: Chat;
    event: Event;
    currentUser: User;
    allUsers: User[];
    onPayExpense: (chatId: number, expenseId: number) => void;
}

const SharedExpenses: React.FC<SharedExpensesProps> = ({ chat, event, currentUser, allUsers, onPayExpense }) => {
    if (!chat.expenses || chat.expenses.length === 0) {
        return null;
    }

    const totalCost = chat.expenses.reduce((acc, expense) => acc + expense.amount, 0);
    const costPerPerson = totalCost / event.participants.length;

    const participantsWithStatus = event.participants.map(participant => {
        const hasPaid = chat.expenses!.every(expense => expense.paidByUserIds.includes(participant.id));
        return { ...participant, hasPaid };
    });
    
    const totalPaidAmount = participantsWithStatus.filter(p => p.hasPaid).length * costPerPerson;

    const progressPercentage = totalCost > 0 ? (totalPaidAmount / totalCost) * 100 : 0;

    const currentUserParticipant = participantsWithStatus.find(p => p.id === currentUser.id);

    return (
        <div className="p-3 bg-blue-50 border-b border-blue-200">
            <h4 className="font-bold text-blue-900 mb-2">Общие расходы</h4>
            
            <div className="mb-3">
                <div className="flex justify-between items-center text-sm font-semibold text-blue-800 mb-1">
                    <span>Собрано: {totalPaidAmount.toLocaleString('ru-RU')} ₽</span>
                    <span>Всего: {totalCost.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>
            
            <details className="text-sm">
                <summary className="cursor-pointer font-semibold text-blue-800 hover:underline">
                    Показать детали ({participantsWithStatus.filter(p=>p.hasPaid).length}/{event.participants.length} оплатили)
                </summary>
                <div className="mt-2 space-y-2 pl-2">
                    {participantsWithStatus.map(p => (
                        <div key={p.id} className="flex items-center justify-between p-2 bg-white/60 rounded-md">
                            <div className="flex items-center">
                                <img src={p.avatar} alt={p.name} className="w-6 h-6 rounded-full mr-2"/>
                                <span>{p.name}</span>
                            </div>
                            {p.hasPaid ? (
                                <span className="flex items-center text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                                    <CheckIcon className="w-3 h-3 mr-1"/>
                                    Оплачено
                                </span>
                            ) : (
                                <span className="text-xs font-bold text-red-600">
                                    {costPerPerson.toLocaleString('ru-RU')} ₽
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </details>

            {currentUserParticipant && !currentUserParticipant.hasPaid && (
                <button
                    onClick={() => chat.expenses!.forEach(expense => onPayExpense(chat.id, expense.id))}
                    className="w-full mt-3 py-2 px-4 rounded-lg font-semibold transition-colors duration-300 bg-secondary text-white hover:bg-green-600"
                >
                    Скинуться ({costPerPerson.toLocaleString('ru-RU')} ₽)
                </button>
            )}
        </div>
    );
};

export default SharedExpenses;