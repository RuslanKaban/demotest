import React, { useState } from "react";
import styles from "./Formation.module.css"
import axios from "axios";

const Formation: React.FC = () => {
    const [currentUser, setCurrentUser] = useState('');
    const [selectedCar, setSelectedCar] = useState('');
    const [currentPhone, setCurrentPhone] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [paymentType, setPaymentType] = useState('');
    const [currentEmail, setCurrentEmail] = useState('');


    const [isAgreed, setIsAgreed] = useState(false);

    const newApplication = {
        user: currentUser,
        phone: currentPhone,
        email: currentEmail,
        car: selectedCar,
        date: selectedDate,
        time: selectedTime,
        paymentType: paymentType,
        status: "В обработке"
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isAgreed) {
            alert("Вы должны согласиться с условиями!");
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/api/database", newApplication);
            alert("Заявка создана!");
            
        } catch (error) {
            console.error(error);
            alert("Ошибка при создании заявки!");
        }

    };

    return (
        <div className={styles.container}>
            <h1 className={styles['container__title']}>Создать заявку</h1>
            <form className={styles['container__form']} action="" onSubmit={handleSubmit}>
                <input className={styles['form__input--fio']} type="text" placeholder="Введите ФИО" required value={currentUser} onChange={e => setCurrentUser(e.target.value)} />
                <input className={styles['form__input--phone']} type="tel" placeholder="Введите номер" required value={currentPhone} onChange={e => setCurrentPhone(e.target.value)} />
                <input className={styles['form__input--email']} type="email" placeholder="Введите Email" required value={currentEmail} onChange={e => setCurrentEmail(e.target.value)} />
                <select className={styles['form__input--auto']} value={selectedCar} onChange={e => setSelectedCar(e.target.value)} required>
                    <option value="" disabled>Выберите автомобиль</option>
                    <option value="Toyota Camry">Toyota Camry</option>
                    <option value="BMW X5">BMW X5</option>
                    <option value="Tesla Model 3">Tesla Model 3</option>
                </select>
                <input className={styles['form__input--date']}  type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} required />
                <input className={styles['form__input--time']} type="time" value={selectedTime} onChange={e => setSelectedTime(e.target.value)} required />
                <select className={styles['form__input--paymentType']} value={paymentType} onChange={e => setPaymentType(e.target.value)} required>
                    <option value="" disabled>Выберите тип оплаты</option>
                    <option value="cash">Наличные</option>
                    <option value="card">Банковской картой</option>
                </select>
                <label ><input type="checkbox" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.checked)} /> Я согласен с <a href="#">политикой конфиденциальности</a></label>
                <button className={styles['form__button']} type='submit'>Создать</button>
            </form>

        </div>
    )
}

export default Formation;