const express = require('express');
const router = express.Router();

const opcoes = [
  { nome: 'Presencial', votos: 0 },
  { nome: 'Remoto', votos: 0 }
];

router.get('/enquete', (req, res) => {
  return res.status(200).json({ opcoes });
});

router.post('/enquete/voto', (req, res) => {
  const { opcao } = req.body;

  const itemEncontrado = opcoes.find((item) => item.nome === opcao);

  if (!itemEncontrado) {
    return res.status(400).json({ mensagem: 'Opção inválida ou inexistente.' });
  }

  itemEncontrado.votos += 1;

  return res.status(200).json({ mensagem: 'Voto registrado com sucesso!' });
});

module.exports = router;