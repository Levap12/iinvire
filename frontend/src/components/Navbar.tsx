import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, User, Sparkles } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
    return (
        <header className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link to="/" className={styles.logo}>
                    <Sparkles className={styles.iconGold} size={24} />
                    iInvite
                </Link>

                <nav className={styles.navLinks}>
                    <Link to="/templates" className={styles.link}>Коллекция</Link>
                </nav>

                <div className={styles.actions}>
                    <Link to="/login" className={styles.loginBtn}>
                        <User size={18} />
                        <span>Войти</span>
                    </Link>
                    <Link to="/templates" className="btn btn-primary animate-fade-in">
                        Создать Пригласительное
                    </Link>
                    <button className={styles.mobileMenu}>
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
