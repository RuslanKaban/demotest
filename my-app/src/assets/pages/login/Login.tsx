import React, { useState } from 'react';
import styles from './Login.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';


const Login: React.FC = () => {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [token, setToken] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (login === "avto2024" && password === "priehali") {
            navigate("/admin"); // переходим в админку
        } else {
            try {
                const response = await axios.post("http://localhost:3000/api/login",
                    {
                        login,
                        password
                    });

                const receivedToken = response.data.token;
                setToken(receivedToken)
                localStorage.setItem("token", receivedToken);
                alert("Вход выполнен!");
                navigate('/creation')


            } catch (error: any) {
                if (error.response?.data?.message) {
                    alert(error.response.data.message);
                } else {
                    alert("Ошибка входа!");
                }
                console.error(error);
            }
        };
    };

    return (
        <div className={styles.container}>
            <h1 className={styles['container__title']}>Логин</h1>
            <form className={styles['container__form']} action="" onSubmit={handleLogin}>
                <input className={styles['form__input--login']} type="text" placeholder="Введите логин" required value={login} onChange={e => setLogin(e.target.value)} />
                <input className={styles['form__input--password']} type="password" placeholder="Введите пароль" required value={password} onChange={e => setPassword(e.target.value)} />
                <button className={styles['form__button']} type='submit'>Войти</button>
                <p>Нет аккаунта? <Link to="/">Зарегистрироваться</Link></p>
            </form>
        </div>
    )
}

export default Login;