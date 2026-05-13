import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header style={styles.header}>
            <h2 style={styles.logo}>Mathias Galvan Portfolio</h2>
            <nav style={styles.nav}>
                <Link to="/" style={styles.link}>Home</Link>
                <Link to="/projects" style={styles.link}>Projects</Link>
                <Link to="/resume" style={styles.link}>Resume</Link>
                <Link to="/contact" style={styles.link}>Contact</Link>
            </nav>
        </header>
    );
}

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '20px 40px',
        backgroundColor: '#4A5D6A', /* Soft slate blue that pairs perfectly with cream */
        color: '#FDFBF7', /* Matches the text to your new cream background */
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)' /* Adds a subtle shadow to separate it from the page */
    },
    logo: {
        margin: 0,
        fontSize: '1.5rem',
        letterSpacing: '1px'
    },
    nav: {
        display: 'flex',
        gap: '25px',
        alignItems: 'center'
    },
    link: {
        color: '#FDFBF7',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '1.1rem',
        transition: 'opacity 0.2s'
    }
};