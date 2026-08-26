const express = require("express");

const router = express.Router();
const links = [];
let proximoId = 1;

// GET/links lista todos os links
router.get("/", (req, res) => {
  res.status(200).json(links);
});

// POST/links cria um link { titulo, url } (ambos TEXTO/string)
router.post("/", (req, res) => {
  const { titulo, url } = req.body;

  //valida se ambos os campos de texto foram enviados
  if (!titulo || !url) {
    return res.status(400).json({ erro: "Título e URL são obrigatórios" });
  }

  //cria o novo link com ID sequencial
  const novoLink = {
    id: proximoId++,
    titulo,
    url
  };

  //salva no array e responde com o objeto e status 201
  links.push(novoLink);
  res.status(201).json(novoLink);
});

module.exports = router;
