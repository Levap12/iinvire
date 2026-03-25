import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Eye, MapPin, Calendar, Heart, Image as ImageIcon, Check } from 'lucide-react';
import { apiClient } from '../api/client';
import publicStyles from './PublicInvitation.module.css';
import styles from './Editor.module.css';

interface Settings {
    groomName?: string;
    brideName?: string;
    date?: string;
    time?: string;
    locationName?: string;
    locationAddress?: string;
    welcomeText?: string;
}

interface InvitationData {
    id: string;
    publicSlug: string;
    title: string;
    isPublished: boolean;
    blocks: any[];
    settings: Settings;
    mediaAssets: any[];
}

const EditableText: React.FC<{
    tag?: keyof JSX.IntrinsicElements;
    value: string;
    placeholder: string;
    onChange: (val: string) => void;
    className?: string;
}> = ({ tag: Tag = 'span', value, placeholder, onChange, className }) => {
    const textRef = useRef<HTMLElement>(null);

    // Initial value setup for contentEditable to avoid cursor jumps
    useEffect(() => {
        if (textRef.current && !textRef.current.textContent && value) {
            textRef.current.textContent = value;
        } else if (textRef.current && !value) {
            textRef.current.textContent = placeholder;
        }
    }, []);

    const handleBlur = () => {
        if (textRef.current) {
            const content = textRef.current.textContent || '';
            onChange(content === placeholder ? '' : content);
        }
    };

    const handleFocus = () => {
        if (textRef.current && textRef.current.textContent === placeholder) {
            textRef.current.textContent = '';
        }
    };

    return (
        <Tag
            ref={textRef as any}
            contentEditable
            suppressContentEditableWarning
            className={`${className || ''} ${styles.editableText}`}
            onBlur={handleBlur}
            onFocus={handleFocus}
            dangerouslySetInnerHTML={{ __html: value || placeholder }}
        />
    );
};

const Editor: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [data, setData] = useState<InvitationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchInvite = async () => {
            try {
                const res = await apiClient.get(`/invitations/${id}`);
                const inviteData = res.data;
                setData({
                    ...inviteData,
                    settings: inviteData.settings || {}
                });
            } catch (err) {
                console.error(err);
                navigate('/templates');
            } finally {
                setLoading(false);
            }
        };
        fetchInvite();
    }, [id, navigate]);

    const handleSettingChange = (field: keyof Settings, value: string) => {
        if (!data) return;
        setData({
            ...data,
            settings: { ...data.settings, [field]: value }
        });
    };

    const handleSave = async () => {
        if (!data) return;
        setSaving(true);
        try {
            if (file) {
                const formData = new FormData();
                formData.append('file', file);
                await apiClient.post(`/media/upload/${id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setFile(null);
            }

            const bride = data.settings.brideName || 'Невеста';
            const groom = data.settings.groomName || 'Жених';
            await apiClient.patch(`/invitations/${id}`, {
                title: `Свадьба ${bride} и ${groom}`,
                isPublished: data.isPublished,
                blocks: data.blocks,
                settings: data.settings,
            });

            const res = await apiClient.get(`/invitations/${id}`);
            setData({ ...res.data, settings: res.data.settings || {} });

            // Show temporary success feedback
            const btn = document.getElementById('saveBtn');
            if (btn) {
                const oldText = btn.innerHTML;
                btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Сохранено!';
                btn.classList.add('btn-success');
                setTimeout(() => {
                    btn.innerHTML = oldText;
                    btn.classList.remove('btn-success');
                }, 2000);
            }
        } catch (err) {
            console.error(err);
            alert('Ошибка при сохранении');
        } finally {
            setSaving(false);
        }
    };

    if (loading || !data) return <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>Загрузка редактора...</div>;

    const uploadedImagePreview = file ? URL.createObjectURL(file) : (data.mediaAssets[0]?.url || "/placeholder-couple.jpg");

    return (
        <div className={styles.inlineEditorPage}>
            {/* Hovering Toolbar */}
            <div className={styles.topToolbar}>
                <div className={styles.statusGroup}>
                    <div className={styles.publishToggle}>
                        <label className={styles.switch}>
                            <input
                                type="checkbox"
                                checked={data.isPublished}
                                onChange={(e) => setData({ ...data, isPublished: e.target.checked })}
                            />
                            <span className={styles.slider}></span>
                        </label>
                        <span style={{ fontSize: '0.85rem' }}>
                            {data.isPublished ? 'Опубликовано' : 'Черновик'}
                        </span>
                    </div>
                </div>

                <div className={styles.actionGroup}>
                    {data.isPublished && (
                        <a href={`/i/${data.publicSlug}`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            <Eye size={16} style={{ marginRight: '0.5rem' }} /> Сайт
                        </a>
                    )}
                    <button id="saveBtn" className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={16} /> {saving ? '...' : 'Сохранить'}
                    </button>
                </div>
            </div>

            {/* WYSIWYG Canvas identical to PublicInvitation */}
            <div className={publicStyles.publicPage} style={{ paddingTop: '100px', minHeight: '100vh', background: 'transparent' }}>
                <div className={publicStyles.contentWrapper}>
                    <div className={publicStyles.badge}>
                        <Heart size={14} className={publicStyles.goldText} />
                        <span>Мы женимся!</span>
                    </div>

                    <h1 className={publicStyles.title} style={{ cursor: 'pointer' }}>
                        <EditableText
                            value={data.settings.brideName || ''}
                            placeholder="Невеста"
                            onChange={(val) => handleSettingChange('brideName', val)}
                        />
                        <br />
                        <em className={publicStyles.goldText} style={{ pointerEvents: 'none' }}>&amp;</em>
                        <br />
                        <EditableText
                            value={data.settings.groomName || ''}
                            placeholder="Жених"
                            onChange={(val) => handleSettingChange('groomName', val)}
                        />
                    </h1>

                    <div className={publicStyles.subtitle} style={{ width: '100%', cursor: 'pointer' }}>
                        <EditableText
                            tag="p"
                            value={data.settings.welcomeText || ''}
                            placeholder="Приглашаем вас разделить с нами радость этого особенного дня. Ваше присутствие сделает наш праздник незабываемым."
                            onChange={(val) => handleSettingChange('welcomeText', val)}
                            style={{ margin: 0, width: '100%' }}
                        />
                    </div>

                    <div className={publicStyles.divider}></div>

                    <div className={publicStyles.detailsGrid}>
                        <div className={`glass-card ${publicStyles.detailCard}`}>
                            <Calendar className={publicStyles.goldText} size={32} />
                            <h3>Когда</h3>
                            <EditableText
                                tag="div"
                                value={data.settings.date || ''}
                                placeholder="12 Августа 2026"
                                onChange={(val) => handleSettingChange('date', val)}
                                style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: '#fff', marginBottom: '0.2rem' }}
                            />
                            <EditableText
                                tag="div"
                                value={data.settings.time || ''}
                                placeholder="Сбор гостей в 15:00"
                                onChange={(val) => handleSettingChange('time', val)}
                                style={{ fontSize: '1rem', color: '#ccc' }}
                            />
                        </div>

                        <div className={`glass-card ${publicStyles.detailCard}`}>
                            <MapPin className={publicStyles.goldText} size={32} />
                            <h3>Где</h3>
                            <EditableText
                                tag="div"
                                value={data.settings.locationName || ''}
                                placeholder="Ресторан Grand Hall"
                                onChange={(val) => handleSettingChange('locationName', val)}
                                style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: '#fff', marginBottom: '0.2rem' }}
                            />
                            <EditableText
                                tag="div"
                                value={data.settings.locationAddress || ''}
                                placeholder="Алматы, пр. Аль-Фараби 1"
                                onChange={(val) => handleSettingChange('locationAddress', val)}
                                style={{ fontSize: '1rem', color: '#ccc' }}
                            />
                        </div>
                    </div>

                    <div className={publicStyles.photoGallery}>
                        <div
                            className={`${publicStyles.aestheticPhoto} ${styles.editablePhoto}`}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <img src={uploadedImagePreview} alt="Молодожены" />
                            <div className={publicStyles.photoOverlay}></div>
                            <div className={styles.photoHoverOverlay}>
                                <ImageIcon size={32} />
                                <span>Изменить фото</span>
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                ref={fileInputRef}
                                onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Editor;
