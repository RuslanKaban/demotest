import React, {useState,useEffect,useRef} from 'react';
import styles from './Registration.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { IMask } from 'react-imask';
import axios from 'axios';

const Registration: React.FC = () => {
const [login, setLogin] = useState("");
const [password, setPassword] = useState("");
const [FIO, setFIO] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [token, setToken] = useState<string | null>(null);
const navigate = useNavigate();

const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
}

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (password.length < 6) {
    alert("Пароль слишком короткий");
    return;
  }

  try {
    const response = await axios.post("http://localhost:3000/api/register", {
      login,
      password,
      FIO,
      phone,
      email,
    });

    const receivedToken = response.data.token;
    setToken(receivedToken);

    console.log("✅ Регистрация успешна. Токен:", receivedToken);
    navigate('/login')
} catch (error: any) {
  if (error.response && error.response.data && error.response.data.message) {
    alert(error.response.data.message);
  } else {
    alert("Ошибка регистрации!");
  }
  console.error("Ошибка при регистрации:", error);
}
};



const loginRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  if (loginRef.current) {
    IMask(loginRef.current, {
      mask: /^[a-zA-Z]*$/
    });
  }
}, []);

const phoneRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  if (phoneRef.current) {
    IMask(phoneRef.current, {
      mask: '+7(000)-000-00-00'
    });
  }
}, []);
return (
    <div className={styles.container}>
        <h1 className={styles['container__title']}>Регистрация</h1>
        <form className={styles['container__form']} action="" onSubmit={handleSubmit}>
        <input className={styles['form__input--login']} type="text" placeholder="Введите логин" required ref={loginRef} value={login} onChange={e => setLogin(e.target.value)}/>
        <input className={styles['form__input--password']} type="password" placeholder="Введите пароль" required onChange={handlePasswordChange} />
        <input className={styles['form__input--fio']} type="text" placeholder="Введите ФИО" required value={FIO} onChange={e => setFIO(e.target.value)}/>
        <input className={styles['form__input--phone']} type="tel" placeholder="+7(XXX)-XXX-XX-XX" required value={phone} ref={phoneRef} onChange={e => setPhone(e.target.value)}/>
        <input className={styles['form__input--email']} type="email" placeholder="Введите Email" required value={email} onChange={e => setEmail(e.target.value)} />
        <button className={styles['form__button']} type='submit'>Зарегистрироваться</button>
        <p>Уже есть аккаунт?<Link to="/Login"> Войти</Link></p>
        </form>
    </div>
)
}

export default Registration;