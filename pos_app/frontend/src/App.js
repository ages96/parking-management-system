import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import CheckInPage from './pages/CheckInPage';
import CheckOutPage from './pages/CheckOutPage';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container flex items-center gap-6 py-4">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-red-600 font-bold' : 'text-gray-700'}>Check-In</NavLink>
          <NavLink to="/checkout" className={({ isActive }) => isActive ? 'text-red-600 font-bold' : 'text-gray-700'}>Check-Out</NavLink>
        </div>
      </header>
      <main className="container py-10">
        <Routes>
          <Route path="/" element={<CheckInPage />} />
          <Route path="/checkout" element={<CheckOutPage />} />
        </Routes>
      </main>
    </div>
  );
}
