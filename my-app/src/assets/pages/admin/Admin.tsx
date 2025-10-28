import React, { useEffect, useState } from "react";
import styles from "./Admin.module.css";
import axios from "axios";

const Admin: React.FC = () => {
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
        axios
            .get("http://localhost:3000/api/database")
            .then((response) => setApplications(response.data))
            .catch((error) => console.error(error));
    }, []);

    const handleSave = async (
        e: React.MouseEvent<HTMLButtonElement>,
        id: number,
        newStatus: string,
        reason: string = ""
    ) => {
        e.preventDefault();
        try {
            const res = await axios.put(`http://localhost:3000/api/database/${id}`, {
                status: newStatus,       // ✅ здесь
                declineReason: reason || ""
            });
            setApplications((prev) =>
                prev.map((app) => (app.id === id ? res.data : app))
            );

            alert("Статус обновлён");
        } catch (error) {
            console.error(error);
        }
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
            <h1>Админ-панель</h1>
            <div className={styles['container__cards']}>
                {applications.map((r) => (
                    <div className={styles['cards__applicationCard']} key={r.id}>
                        <p><b>Имя:</b> {r.user}</p>
                        <p><b>Телефон:</b> {r.phone}</p>
                        <p><b>Email:</b> {r.email}</p>
                        <p><b>Автомобиль:</b> {r.car}</p>
                        <p><b>Статус:</b> <Status text={r.status} /></p>

                        {/* Выпадающий список статуса */}
                        <select className={styles['cards__select']}
                            value={r.status}
                            onChange={(e) => {
                                const newStatus = e.target.value;
                                setApplications((prev) =>
                                    prev.map((app) =>
                                        app.id === r.id ? { ...app, status: newStatus } : app
                                    )
                                );
                            }}
                        >
                            <option value="ожидает">Ожидает</option>
                            <option value="одобрено">Одобрено</option>
                            <option value="отклонено">Отклонено</option>
                            <option value="выполнено">Выполнено</option>
                        </select>

                        {/* Если отклонено — показать поле причины */}
                        {r.status === "отклонено" && (
                            <input
                                type="text"
                                placeholder="Причина отказа"
                                onChange={(e) => {
                                    const reason = e.target.value;
                                    setApplications((prev) =>
                                        prev.map((app) =>
                                            app.id === r.id ? { ...app, declineReason: reason } : app
                                        )
                                    );
                                }}
                            />
                        )}

                        <button className={styles['container__button']}
                            onClick={(e) =>
                                handleSave(e, r.id, r.status, r.declineReason || "")
                            }
                        >
                            Сохранить
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Admin;
