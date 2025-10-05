import React, { useState } from 'react';
import Modal from './Modal';

interface AddExpenseModalProps {
    chatId: number;
    onClose: () => void;
    onSubmit: (chatId: number, description: string, amount: number) => void;
}

const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ chatId, onClose, onSubmit }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numericAmount = parseFloat(amount);
        if (!description.trim() || isNaN(numericAmount) || numericAmount <= 0) {
            alert('Пожалуйста, введите корректное описание и сумму.');
            return;
        }
        onSubmit(chatId, description, numericAmount);
    };

    return (
        <Modal isOpen={true} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold text-text">Добавить расход</h2>
                
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-subtle">Описание</label>
                    <input
                    id="description"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    placeholder="Например, аренда мяча"
                    required
                    />
                </div>

                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-subtle">Сумма (₽)</label>
                    <input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    placeholder="500"
                    required
                    min="0.01"
                    step="0.01"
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
                    Добавить
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default AddExpenseModal;