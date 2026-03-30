<<<<<<< HEAD
import { useState } from 'react';
import { useAuth } from './AuthContext';
import styles from './Login.module.css';
export default function Login() {
    const { state, dispatch } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
=======
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import api from '../../api/axios';
import styles from './Login.module.css';

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { state, dispatch } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const from = (location.state as any)?.from || '/dashboard';

    useEffect(() => {
        if (state.user) navigate(from, { replace: true });
    }, [state.user, navigate, from]);

>>>>>>> 2716f7d (tp_3)
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        dispatch({ type: 'LOGIN_START' });
        try {
<<<<<<< HEAD
            const res = await fetch(
                `http://localhost:4000/users?email=${email}`
            );
            const users = await res.json();
=======
            const { data: users } = await api.get(`/users?email=${email}`);
>>>>>>> 2716f7d (tp_3)
            if (users.length === 0 || users[0].password !== password) {
                dispatch({ type: 'LOGIN_FAILURE', payload: 'Email ou mot de passe incorrect' });
                return;
            }
<<<<<<< HEAD
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        6
            dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        } catch {
            dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' });
        }
    }
=======
            const { password: _, ...user } = users[0];
            dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        } catch {
            dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur serveur' });
        }
    }

>>>>>>> 2716f7d (tp_3)
    return (
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h1 className={styles.title}>TaskFlow</h1>
                <p className={styles.subtitle}>Connectez-vous pour continuer</p>
                {state.error && <div className={styles.error}>{state.error}</div>}
<<<<<<< HEAD
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={styles.input}
                    required
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={styles.input}
                    required
                />
                <button
                    type="submit"
                    className={styles.button}
                    disabled={state.loading}
                >
=======
                <input type="email" placeholder="Email"
                    value={email} onChange={e => setEmail(e.target.value)}
                    className={styles.input} required />
                <input type="password" placeholder="Mot de passe"
                    value={password} onChange={e => setPassword(e.target.value)}
                    className={styles.input} required />
                <button type="submit" className={styles.button} disabled={state.loading}>
>>>>>>> 2716f7d (tp_3)
                    {state.loading ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>
        </div>
    );
}