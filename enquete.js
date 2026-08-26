const express = require("express");

const router = express.Router();

// ─── Tarefa C — Enquete rápida ────────────────────────────────────────────────
// Armazenamento EM MEMÓRIA (não use banco de dados neste trabalho).
const opcoes = [
  { nome: "Presencial", votos: 0 },
  { nome: "Remoto", votos: 0 },
  { nome: "Híbrido", votos: 0 },
];

// GET /enquete — retorna as opções com a contagem de votos.
router.get("/", (req, res) => {
  res.status(200).json({ opcoes });
});

// POST /enquete/voto — corpo { opcao }: incrementa o voto daquela opção.
router.post("/voto", (req, res) => {
  const { opcao } = req.body;

  const encontrada = opcoes.find((item) => item.nome === opcao);

  if (!encontrada) {
    return res.status(400).json({ erro: "opção não existe" });
  }

  encontrada.votos += 1;

  return res.status(200).json({ opcoes });
});

module.exports = router;