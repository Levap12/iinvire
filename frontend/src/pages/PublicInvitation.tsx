import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Calendar, Heart } from 'lucide-react';
import { apiClient } from '../api/client';
import styles from './PublicInvitation.module.css';

interface Settings {
    groomName?: string;
    brideName?: string;
    date?: string;
    time?: string;
    locationName?: string;
    locationAddress?: string;
    welcomeText?: string;
}

interface PublicData {
    title: string;
    template: {
        name: string;
    };
    settings: Settings;
    mediaAssets: any[];
}

const PublicInvitation: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [data, setData] = useState<PublicData | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchPublic = async () => {
            try {
                const res = await apiClient.get(`http://localhost:3000/i/${slug}`, { baseURL: '' });
                const inviteData = res.data;
                setData({
                    ...inviteData,
                    settings: inviteData.settings || {}
                });
            } catch (err) {
                console.error(err);
                setError(true);
            }
        };
        fetchPublic();
    }, [slug]);

    if (error) {
        return (
            <div className={styles.errorScreen}>
                <h2>Пригласительное не найдено</h2>
                <p>Возможно ссылка недействительна или черновик еще не опубликован.</p>
            </div>
        );
    }

    if (!data) return <div className={styles.loadingScreen}>Загрузка...</div>;

    const bride = data.settings.brideName || 'Невеста';
    const groom = data.settings.groomName || 'Жених';
    const date = data.settings.date || 'Дата не указана';
    const locationName = data.settings.locationName || 'Место не указано';
    const welcome = data.settings.welcomeText || 'Приглашаем вас разделить с нами радость этого особенного дня. Ваше присутствие сделает наш праздник незабываемым.';

    return (
        <div className={styles.publicPage}>
            <div className={styles.contentWrapper}>
                <div className={styles.badge}>
                    <Heart size={14} className={styles.goldText} />
                    <span>Мы женимся!</span>
                </div>

                <h1 className={styles.title}>
                    {bride} <br /> <em className={styles.goldText}>&amp;</em> <br /> {groom}
                </h1>

                <p className={styles.subtitle}>{welcome}</p>

                <div className={styles.divider}></div>

                <div className={styles.detailsGrid}>
                    <div className={`glass-card ${styles.detailCard}`}>
                        <Calendar className={styles.goldText} size={32} />
                        <h3>Когда</h3>
                        <p>{date}{data.settings.time && <><br />{data.settings.time}</>}</p>
                    </div>
                    <div className={`glass-card ${styles.detailCard}`}>
                        <MapPin className={styles.goldText} size={32} />
                        <h3>Где</h3>
                        <p>{locationName}{data.settings.locationAddress && <><br />{data.settings.locationAddress}</>}</p>
                    </div>
                </div>

                {data.mediaAssets && data.mediaAssets.length > 0 && (
                    <div className={styles.photoGallery}>
                        <div className={styles.aestheticPhoto}>
                            {/* Wait, the endpoint serves the static files if we config it. 
                                Since it's MVP, we just show a placeholder if no real link is returned by static serving */}
                            <img src={data.mediaAssets[0]?.url || "/placeholder-couple.jpg"} alt="Молодожены" />
                            <div className={styles.photoOverlay}></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicInvitation;
