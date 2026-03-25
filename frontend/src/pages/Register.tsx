import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { apiClient } from '../api/client';
import styles from './Auth.module.css';

const Register: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await apiClient.post('/auth/register', formData);
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('user', JSON.stringify(data.user));
            navigate('/templates');
        } catch (err: any) {
            setError(
                typeof err.response?.data?.message === 'object'
                    ? err.response.data.message.join(', ')
                    : err.response?.data?.message || 'Ошибка регистрации'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={`glass-panel ${styles.authCard} animate-fade-in`}>
                <div className={styles.authHeader}>
                    <Sparkles className={styles.iconGold} size={32} />
                    <h2>Начните свою историю</h2>
                    <p>Создайте аккаунт и выберите идеальный дизайн</p>
                </div>

                {error && <div className={styles.errorAlert}>{error}</div>}

                <form onSubmit={handleSubmit} className={styles.authForm}>
                    <div className={styles.inputGroup}>
                        <label>Имя</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Анна"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Email</label>
                        <input
                            type="email"
                            className="input-field"
                            placeholder="anna@example.com"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Пароль</label>
                        <input
                            type="password"
                            className="input-field"
                            placeholder="Минимум 6 символов"
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                            required
                            minLength={6}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ width: '100%', marginTop: '1rem' }}
                    >
                        {loading ? 'Создание...' : 'Создать аккаунт'}
                        {!loading && <ArrowRight size={18} />}
                    </button>
                </form>

                <div className={styles.authFooter}>
                    <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
