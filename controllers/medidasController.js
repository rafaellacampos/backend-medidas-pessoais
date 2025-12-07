// controllers/medidasController.js
const Medidas = require("../models/Medidas");
const { nanoid } = require("nanoid");

// GET /medidas/minhas
exports.getMinhasMedidas = async (req, res) => {
  try {
    const medidas = await Medidas.findOne({ user: req.userId });
    res.json(medidas || {});
  } catch (err) {
    console.error("ERRO getMinhasMedidas:", err);
    res.status(500).json({ message: "Erro ao buscar medidas." });
  }
};

// POST /medidas
exports.salvarMedidas = async (req, res) => {
  try {
    const { busto, torax, cintura, quadril, coxa, pe } = req.body;

    let medidas = await Medidas.findOne({ user: req.userId });

    if (!medidas) {
      medidas = await Medidas.create({
        user: req.userId,
        busto,
        torax,
        cintura,
        quadril,
        coxa,
        pe,
      });
    } else {
      medidas.busto = busto;
      medidas.torax = torax;
      medidas.cintura = cintura;
      medidas.quadril = quadril;
      medidas.coxa = coxa;
      medidas.pe = pe;
      await medidas.save();
    }

    res.json(medidas);
  } catch (err) {
    console.error("ERRO salvarMedidas:", err);
    res.status(500).json({ message: "Erro ao salvar medidas." });
  }
};

// POST /medidas/generate-code
exports.gerarCodigo = async (req, res) => {
  try {
    let medidas = await Medidas.findOne({ user: req.userId });
    if (!medidas) {
      return res.status(400).json({ message: "Nenhuma medida encontrada." });
    }

    if (!medidas.codigoPublico) {
      medidas.codigoPublico = nanoid(8);
      await medidas.save();
    }

    res.json({ codigo: medidas.codigoPublico });
  } catch (err) {
    console.error("ERRO gerarCodigo:", err);
    res.status(500).json({ message: "Erro ao gerar código." });
  }
};

// GET /medidas/publico?codigo=XYZ
exports.getPublicasPorCodigo = async (req, res) => {
  try {
    const { codigo } = req.query;
    const medidas = await Medidas.findOne({ codigoPublico: codigo });

    if (!medidas) {
      return res.status(404).json({ message: "Não encontrado." });
    }

    res.json({
      busto: medidas.busto,
      torax: medidas.torax,
      cintura: medidas.cintura,
      quadril: medidas.quadril,
      coxa: medidas.coxa,
      pe: medidas.pe,
    });
  } catch (err) {
    console.error("ERRO getPublicasPorCodigo:", err);
    res.status(500).json({ message: "Erro ao buscar medidas públicas." });
  }
};
