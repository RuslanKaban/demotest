import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const app = express();
app.use(cors());
app.use(express.json());

const users = [];

app.post("/api/register", async (req, res) => {
  try {
    const { login, password, FIO, phone, email } = req.body;

    const existingUser = users.find(u => u.login === login);
    if (existingUser) {
      return res.status(400).json({ message: "Пользователь уже существует" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = { login, password: hashedPassword, FIO, phone, email };
    users.push(newUser);

    const token = jwt.sign(
      { login: newUser.login, email: newUser.email },
      "secret_key",
      { expiresIn: "1d" }
    );

    res.json({ message: "Регистрация прошла успешно!", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.post("/api/login", async (req, res) => {
  const SECRET_KEY = "secret_key";
  const { login, password } = req.body;
  const user = users.find((u) => u.login === login);

  if (!user) return res.status(400).json({ message: "Пользователь не найден" });

  const isPassValid = await bcrypt.compare(password, user.password);
  if (!isPassValid) return res.status(400).json({ message: "Неверный пароль" });

  const token = jwt.sign({ id: user.id, login: user.login }, SECRET_KEY, {
    expiresIn: "1h",
  });

  res.json({ token });
});

const applications = [];

app.post('/api/database', (req, res) =>{
    const newApplication = req.body

    newApplication.id = applications.length + 1

    applications.push(newApplication)

    res.json({message: 'Заявка создана!', application: newApplication})
})

app.get('/api/database', (req, res) => {
    res.json(applications);
});

app.get('/api/applications/:user', (req, res) => {
    const userApplications = applications.filter(app => app.user === req.params.user);
    res.json(userApplications);
});


app.put("/api/database/:id", (req, res) => {
  const { id } = req.params;
  const { status, declineReason } = req.body;

  const application = applications.find(a => a.id === Number(id));
  if (!application) return res.status(404).send("Not found");

  application.status = status;
  application.declineReason = declineReason || "";

  res.json(application);
});



const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Сервер запущен на http://localhost:${PORT}`));