import React from "react";
import { Link } from "react-router-dom";
import styles from "./navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <h1>Exclusive</h1>
      </div>

      <div className={styles.links}>
        <Link to="/" className={styles.link}>
          Home
        </Link>
        <Link to="/cart" className={styles.link}>
          Cart
        </Link>
        <Link to="/contact" className={styles.link}>
          Contact
        </Link>
        <Link to="/signup" className={styles.link}>
          Signup
        </Link>
      </div>

      <div className={styles.search}>
        <input type="text" placeholder="What are you looking for?" />
      </div>
    </nav>
  );
}

export default Navbar;
