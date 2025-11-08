// src/components/Footer.js
import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      © 2025 Meal App | Powered by <a href="https://www.themealdb.com" target="_blank" rel="noopener noreferrer">TheMealDB</a>
    </footer>
  );
}

export default Footer;
