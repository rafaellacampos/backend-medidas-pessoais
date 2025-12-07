// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const medidasRoutes = require("./routes/medidasRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS — libera o frontend do Vite
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// rota simples só pra teste
app.get("/", (req, res) => {
  res.send("API Medidas Pessoais OK");
});

// rotas principais
app.use("/auth", authRoutes);
app.use("/medidas", medidasRoutes);

// conexão MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Conectado ao MongoDB");
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erro ao conectar no MongoDB:", err);
  });
