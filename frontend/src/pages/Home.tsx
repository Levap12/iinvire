import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart } from 'lucide-react';
import styles from './Home.module.css';

const Home: React.FC = () => {
    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.glowOrb}></div>
                <div className={`container ${styles.heroContainer}`}>

                    <div className={styles.heroContent}>
                        <div className={styles.badge}>
                            <Star size={14} className={styles.goldText} />
                            <span>Создайте приглашения, о которых будут говорить</span>
                        </div>

                        <h1 className={styles.title}>
                            Ваша Идеальная <br />
                            <span className={styles.goldText}>История Любви</span> <br />
                            В Цифровом Формате
                        </h1>

                        <p className={styles.subtitle}>
                            Премиальные свадебные сайты-приглашения с адаптивным дизайном,
                            анимациями и удобным управлением гостями.
                        </p>

                        <div className={styles.ctaGroup}>
                            <Link to="/templates" className={`btn btn-primary ${styles.btnLarge}`}>
                                Выбрать Шаблон
                                <ArrowRight size={18} />
                            </Link>
                            <Link to="/demo" className={`btn btn-outline ${styles.btnLarge}`}>
                                Смотреть Пример
                            </Link>
                        </div>

                        <div className={styles.statsRow}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>50+</span>
                                <span className={styles.statLabel}>Дизайнерских Шаблонов</span>
                            </div>
                            <div className={styles.divider}></div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>10k+</span>
                                <span className={styles.statLabel}>Счастливых Пар</span>
                            </div>
                        </div>
                    </div>

                    {/* Visual Showcase Asymmetry */}
                    <div className={styles.visualColumn}>
                        <div className={styles.imageCard}>
                            <div className={styles.imagePlaceholder}>
                                <Heart className={styles.goldText} size={48} />
                                <p>Эстетичный Дизайн</p>
                            </div>
                            <div className={styles.cardFloatingItem}>
                                <span>Анна & Иван</span>
                                <small>12.08.2026</small>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Home;
