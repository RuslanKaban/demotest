import React, { useState, useEffect } from "react";
import styles from "./Creation.module.css"
import { useNavigate } from "react-router-dom";
import axios from "axios";


const Creation: React.FC = () => {
    const navigate = useNavigate();

    interface Application {
        id: number;
        user: string;
        phone: string;
        email: string;
        car: string;
        date: string;
        time: string;
        paymentType: string;
        status: string;
        declineReason?: string;
    }

    const [applications, setApplications] = useState<Application[]>([]);


    useEffect(() => {
        axios.get("http://localhost:3000/api/database")
            .then(response => setApplications(response.data))
            .catch(error => console.error(error));
    }, []);

    const handleTransition: React.MouseEventHandler<HTMLButtonElement> = () => {
        navigate('/formation');
    };
    const Status = ({ text }: { text: string }) => {
    const getStatusClass = () => {
        if (text === "ожидает") return styles.pending;
        if (text === "одобрено") return styles.approved;
        if (text === "отклонено") return styles.rejected;
        if (text === "выполнено") return styles.completed;
        return "";
    };

    return <span className={getStatusClass()}>{text}</span>;
};

    return (
        <div className={styles['container']}>
            <button className={styles['container__button']} onClick={handleTransition}>Создать новую заявку</button>

            <div className={styles['container__cards']}>
                {applications.map(app => (
                    <div key={app.id} className={styles['cards__applicationCard']}>
                        <p>ФИО: {app.user}</p>
                        <p>Телефон: {app.phone}</p>
                        <p>Email: {app.email}</p>
                        <p>Авто: {app.car}</p>
                        <p>Дата: {app.date}</p>
                        <p>Время: {app.time}</p>
                        <p>Тип оплаты: {app.paymentType}</p>
                         <p><b>Статус:</b> <Status text={app.status} /></p>

                        {app.status === "отклонено" && app.declineReason && (
                            <p><b>Причина отказа:</b> {app.declineReason}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Creation