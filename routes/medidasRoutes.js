// routes/medidasRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  getMinhasMedidas,
  salvarMedidas,
  gerarCodigo,
  getPublicasPorCodigo,
} = require("../controllers/medidasController");

// ✅ Rotas protegidas – exigem token
router.get("/minhas", auth, getMinhasMedidas);
router.post("/", auth, salvarMedidas);
router.post("/generate-code", auth, gerarCodigo);

// ✅ Rota pública para ver pela URL/código
router.get("/publico", getPublicasPorCodigo);

module.exports = router;
