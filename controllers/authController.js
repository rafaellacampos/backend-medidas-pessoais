// controllers/authController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Preencha todos os campos." });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "E-mail já cadastrado." });
    }

    const user = await User.create({
      name,
      email,
      password, // senha simples
    });

    const token = generateToken(user);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Erro ao cadastrar." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // procura o usuário com email E senha iguais
    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }

    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Erro ao logar." });
  }
};
