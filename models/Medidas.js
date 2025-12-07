const mongoose = require("mongoose");

const medidasSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  busto: Number,
  torax: Number,
  cintura: Number,
  quadril: Number,
  coxa: Number,
  pe: Number,
  codigoPublico: String,
});

module.exports = mongoose.model("Medidas", medidasSchema);
