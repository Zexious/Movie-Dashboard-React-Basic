import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/img/logo.svg';
import './css/Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="nav">
      <div className='navigation'>
        <ul>
          <li className='logo'>
            <img className="logo-img" src={logo} alt="Logo" />
            <h1 className='nav-title'>SyMovie</h1>
          </li>
          <li>
            <Link to="/ranking">Ranking</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </div>

      <div className='user-action'>
        <ul>
          <li>
            <Link to="/ranking">Search</Link>
          </li>
          <li>
            <Link to="/about">Account</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;