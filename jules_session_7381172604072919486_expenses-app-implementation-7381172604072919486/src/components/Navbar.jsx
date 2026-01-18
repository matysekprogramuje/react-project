import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Domů</Link></li>
        <li><Link to="/expenses">Výdaje</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
