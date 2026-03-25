import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Eye } from 'lucide-react';
import { apiClient } from '../api/client';
import styles from './Templates.module.css';

interface Template {
    id: string;
    name: string;
    slug: string;
    description: string;
    previewImageUrl: string | null;
    isPremium: boolean;
}

const Templates: React.FC = () => {
    const navigate = useNavigate();
    const [templates, setTemplates] = useState<Template[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const { data } = await apiClient.get('/templates');
                setTemplates(data);
            } catch (error) {
                console.error('Failed to load templates', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTemplates();
    }, []);

    const handleSelectTemplate = async (templateId: string) => {
        if (!localStorage.getItem('accessToken')) {
            alert('Пожалуйста, войдите в аккаунт или зарегистрируйтесь для создания пригласительного.');
            navigate('/login');
            return;
        }

        try {
            const { data } = await apiClient.post('/invitations', {
                templateId,
                title: 'Наше Приглашение'
            });
            navigate(`/editor/${data.id}`);
        } catch (err) {
            console.error(err);
            alert('Ошибка при создании пригласительного. Попробуйте еще раз.');
        }
    };

    return (
        <div className={styles.templatesPage}>
            <div className={`container animate-fade-in`}>
                <header className={styles.pageHeader}>
                    <div className={styles.badge}>
                        <Sparkles size={14} className={styles.goldText} />
                        <span>Коллекция Дизайнов</span>
                    </div>
                    <h1 className={styles.title}>Выберите Ваш Идеальный Шаблон</h1>
                    <p className={styles.subtitle}>
                        Каждый шаблон полностью настраивается под ваш вкус. Создайте уникальное пригласительное для вашего особенного дня.
                    </p>
                </header>

                {loading ? (
                    <div className={styles.loader}>Загрузка коллекции...</div>
                ) : (
                    <div className={styles.grid}>
                        {templates.length > 0 ? (
                            templates.map((tpl) => (
                                <div key={tpl.id} className={`glass-card ${styles.card}`}>
                                    <div className={styles.imageWrapper}>
                                        {tpl.previewImageUrl ? (
                                            <img src={tpl.previewImageUrl} alt={tpl.name} />
                                        ) : (
                                            <div className={styles.imagePlaceholder}>
                                                <span>{tpl.name[0]}</span>
                                            </div>
                                        )}
                                        {tpl.isPremium && <span className={styles.premiumTag}>Premium</span>}
                                        <div className={styles.imageOverlay}>
                                            <Link to={`/templates/${tpl.slug}`} className="btn btn-primary">
                                                <Eye size={18} /> Смотреть
                                            </Link>
                                        </div>
                                    </div>
                                    <div className={styles.cardContent}>
                                        <h3>{tpl.name}</h3>
                                        <p>{tpl.description || 'Идеально подойдет для вашей свадьбы.'}</p>
                                        <div className={styles.cardActions}>
                                            <button
                                                className="btn btn-outline"
                                                style={{ width: '100%' }}
                                                onClick={() => handleSelectTemplate(tpl.id)}
                                            >
                                                Выбрать этот дизайн
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className={styles.emptyState}>
                                <p>Пока нет доступных шаблонов.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Templates;
