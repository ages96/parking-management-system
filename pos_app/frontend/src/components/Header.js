import React from 'react';
import { Link } from 'react-router-dom';

export default function Header(){
  return (
    <header className="topbar">
      <nav style={{display:'flex',gap:20}}>
        <Link to="/">Check-In</Link>
        <Link to="/checkout">Check-Out</Link>
      </nav>
    </header>
  );
}
