import React, { useState } from 'react';

interface AuthModalProps {
  onLogin: (userData: { name: string; city?: string }) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'register') {
      if (!name) {
        alert('Пожалуйста, введите ваше имя.');
        return;
      }
      if (!city) {
        alert('Пожалуйста, введите ваш город.');
        return;
      }
      onLogin({ name, city });
    } else { // Login tab
      // For login, we simulate with a default name and let onboarding handle city.
      const loginName = 'Пользователь';
      onLogin({ name: loginName });
    }
  };

  const renderRegisterForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
       <button type="button" className="w-full flex justify-center items-center gap-3 py-2.5 px-4 border border-gray-300 rounded-md font-semibold text-text bg-white hover:bg-gray-50">
          <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.618-3.317-11.28-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.447-2.274 4.481-4.244 5.861l6.19 5.238C42.012 36.49 44 30.638 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>
          Продолжить с Google
      </button>
      <div className="flex items-center">
        <hr className="flex-grow border-gray-300"/>
        <span className="mx-4 text-subtle text-sm">ИЛИ</span>
        <hr className="flex-grow border-gray-300"/>
      </div>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-subtle">Ваше имя</label>
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
       <div>
        <label htmlFor="city" className="block text-sm font-medium text-subtle">Город</label>
        <input id="city" type="text" value={city} onChange={(e) => setCity(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
      <div>
        <label htmlFor="email-reg" className="block text-sm font-medium text-subtle">Email</label>
        <input id="email-reg" type="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
      <div>
        <label htmlFor="password-reg" className="block text-sm font-medium text-subtle">Пароль</label>
        <input id="password-reg" type="password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
      <button type="submit" className="w-full py-2.5 px-4 rounded-lg font-semibold text-white bg-primary hover:bg-primary-hover">
        Создать аккаунт
      </button>
    </form>
  );

  const renderLoginForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
        <button type="button" className="w-full flex justify-center items-center gap-3 py-2.5 px-4 border border-gray-300 rounded-md font-semibold text-text bg-white hover:bg-gray-50">
          <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.618-3.317-11.28-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.447-2.274 4.481-4.244 5.861l6.19 5.238C42.012 36.49 44 30.638 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>
          Продолжить с Google
      </button>
      <div className="flex items-center">
        <hr className="flex-grow border-gray-300"/>
        <span className="mx-4 text-subtle text-sm">ИЛИ</span>
        <hr className="flex-grow border-gray-300"/>
      </div>
      <div>
        <label htmlFor="email-login" className="block text-sm font-medium text-subtle">Email</label>
        <input id="email-login" type="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
      <div>
        <label htmlFor="password-login" className="block text-sm font-medium text-subtle">Пароль</label>
        <input id="password-login" type="password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
      </div>
      <button type="submit" className="w-full py-2.5 px-4 rounded-lg font-semibold text-white bg-primary hover:bg-primary-hover">
        Войти
      </button>
    </form>
  );

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-card rounded-lg shadow-xl p-8">
            <h1 className="text-3xl font-bold text-primary text-center mb-2">PartnerUp</h1>
            <p className="text-subtle text-center mb-6">Найдите компанию для своих увлечений</p>
            
            <div className="flex border-b mb-6">
                <button onClick={() => setActiveTab('register')} className={`flex-1 py-2 font-semibold text-center ${activeTab === 'register' ? 'border-b-2 border-primary text-primary' : 'text-subtle'}`}>Регистрация</button>
                <button onClick={() => setActiveTab('login')} className={`flex-1 py-2 font-semibold text-center ${activeTab === 'login' ? 'border-b-2 border-primary text-primary' : 'text-subtle'}`}>Войти</button>
            </div>

            {activeTab === 'register' ? renderRegisterForm() : renderLoginForm()}
        </div>
    </div>
  );
};

export default AuthModal;