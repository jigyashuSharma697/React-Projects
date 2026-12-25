import React from "react";
import { Link } from "react-router-dom";
import styles from './Navbar.module.scss'

const Navbar = () => {
  return (
    <nav className={`${styles.navBar} container`}>
      <div className="nav-logo">
        <img src="/images/logo.png.png" alt="Do Some Coding Logo" />
      </div>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/Contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
