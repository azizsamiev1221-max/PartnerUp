import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">PartnerUp</h1>
        <div className="relative w-1/3">
           <input
              type="text"
              placeholder="Найти событие или хобби..."
              className="w-full px-4 py-2 border border-gray-200 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-light"
           />
        </div>
      </div>
    </header>
  );
};

export default Header;