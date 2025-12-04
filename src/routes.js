const express = require('express');
const router = express.Router();
const AmigoController = require('./controllers/amigo.controller');
const verifyJWT = require('./middlewares/auth');

// Rota Pública
router.post('/login', AmigoController.login);

// Rotas Privadas (Protegidas pelo JWT)
// Isso atende ao requisito "Segurança"
router.use(verifyJWT);

router.post('/participantes', AmigoController.cadastrar);
router.get('/participantes', AmigoController.listar);
router.delete('/participantes/:id', AmigoController.excluir);
router.post('/sorteio', AmigoController.realizarSorteio);

module.exports = router;