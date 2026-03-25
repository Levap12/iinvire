import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, MapPin, Calendar, Heart } from 'lucide-react';
import { apiClient } from '../api/client';
import styles from './TemplateView.module.css';

interface Template {
    id: string;
    name: string;
    slug: string;
    description: string;
    previewImageUrl: string | null;
    isPremium: boolean;
}

const TemplateView: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [template, setTemplate] = useState<Template | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Scroll to top on load since this is a pseudo-page
        window.scrollTo(0, 0);
        const fetchTemplate = async () => {
            try {
                const { data } = await apiClient.get(`/templates/${slug}`);
                setTemplate(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTemplate();
    }, [slug]);

    const handleSelectTemplate = async () => {
        if (!template) return;
        if (!localStorage.getItem('accessToken')) {
            alert('Пожалуйста, войдите в аккаунт или зарегистрируйтесь для создания пригласительного.');
            navigate('/login');
            return;
        }

        try {
            const { data } = await apiClient.post('/invitations', {
                templateId: template.id,
                title: 'Наше Приглашение'
            });
            navigate(`/editor/${data.id}`);
        } catch (err) {
            alert('Произошла ошибка при создании пригласительного.');
            console.error(err);
        }
    };

    if (loading) return <div className={styles.loadingScreen}>Загрузка приглашения...</div>;

    if (!template) return (
        <div className={styles.errorScreen}>
            <h2>Шаблон не найден</h2>
            <button className="btn btn-outline" onClick={() => navigate('/templates')}>Вернуться к выбору</button>
        </div>
    );

    return (
        <div className={styles.publicPage}>
            {/* Floating Action Bar (not part of the invitation itself) */}
            <div className={styles.floatingBar}>
                <button className={styles.ghostBtn} onClick={() => navigate('/templates')}>
                    <ArrowLeft size={16} /> Назад
                </button>
                <div className={styles.floatingInfo}>
                    <Sparkles size={14} className={styles.goldText} />
                    <span>{template.name}</span>
                </div>
                <button className="btn btn-primary" onClick={handleSelectTemplate}>
                    Использовать Шаблон
                </button>
            </div>

            {/* The Actual Invitation Mockup */}
            <div className={styles.contentWrapper}>
                <div className={styles.badge}>
                    <Heart size={14} className={styles.goldText} />
                    <span>Мы женимся!</span>
                </div>

                <h1 className={styles.title}>
                    Анна <br /><em className={styles.goldText}>&amp;</em><br /> Иван
                </h1>

                <p className={styles.subtitle}>
                    {template.description || "Приглашаем вас разделить с нами радость этого особенного дня. Ваше присутствие сделает наш праздник незабываемым."}
                </p>

                <div className={styles.divider}></div>

                <div className={styles.detailsGrid}>
                    <div className={`glass-card ${styles.detailCard}`}>
                        <Calendar className={styles.goldText} size={32} />
                        <h3>Когда</h3>
                        <p>12 Августа 2026 года<br />Сбор гостей в 15:00</p>
                    </div>
                    <div className={`glass-card ${styles.detailCard}`}>
                        <MapPin className={styles.goldText} size={32} />
                        <h3>Где</h3>
                        <p>Ресторан "Grand Hall"<br />Алматы, пр. Аль-Фараби 1</p>
                    </div>
                </div>

                {template.previewImageUrl && (
                    <div className={styles.photoGallery}>
                        <div className={styles.aestheticPhoto}>
                            <img src={template.previewImageUrl} alt="Эстетика свадьбы" />
                            <div className={styles.photoOverlay}></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TemplateView;
