const jwt = require('jsonwebtoken');
const SECRET = 'minha_chave_secreta_super_segura';

function verifyJWT(req, res, next) {
    const tokenHeader = req.headers['authorization'];
    
    if (!tokenHeader) return res.status(401).json({ erro: "Token não fornecido." });
    
    // Remove o 'Bearer ' se vier junto
    const token = tokenHeader.split(' ')[1] || tokenHeader;

    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ erro: "Token inválido." });
        req.userId = decoded.id;
        next();
    });
}

module.exports = verifyJWT;