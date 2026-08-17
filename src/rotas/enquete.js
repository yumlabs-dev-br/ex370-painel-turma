const express = require("express");

const router = express.Router();

// ─── Tarefa C — Enquete rápida ────────────────────────────────────────────────
// Armazenamento EM MEMÓRIA (não use banco de dados neste trabalho).
// As opções já vêm cadastradas; vocês podem trocar os nomes se quiserem.
const opcoes = [
  { nome: "Presencial", votos: 0 },
  { nome: "Remoto", votos: 0 },
  { nome: "Híbrido", votos: 0 },
];

// GET /enquete — retorna as opções com a contagem de votos.
router.get("/", (req, res) => {
  // TODO (Tarefa C): responda com status 200 e o objeto { opcoes }.

  res.status(200).json({ erro: opcoes });
});

// POST /enquete/voto — corpo { opcao }: incrementa o voto daquela opção.

// 1. Leia `opcao` de req.body.
// 2. Procure a opção pelo nome em `opcoes`.
// 3. Se não existir, responda 400.
// 4. Se existir, incremente `votos` e responda 200.
 router.post("/voto", (req, res) => {
   const { opcao } = req.body;
   
   const encontrada = opcoes.find((item) => item.nome === opcao);
  if (!encontrada) {
    return res.status(400).json({ erro: "Opção inválida ou não encontrada." });
  }

  encontrada.votos += 1;
  return res.status(200).json({ 
    mensagem: "Voto computado com sucesso!", 
    opcao: encontrada 
  });
});

module.exports = router;
