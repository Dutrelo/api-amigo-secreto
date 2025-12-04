const jwt = require('jsonwebtoken');
const SECRET = 'minha_chave_secreta_super_segura';

// Banco de dados em memória
let participantes = []; // Ex: { id: 1, nome: "Davi", email: "davi@teste.com" }
let resultadoSorteio = []; 
let idCounter = 1;

module.exports = {
    // Rota 1: Login (Para gerar o token de segurança)
    login: (req, res) => {
        const { usuario, senha } = req.body;
        // Simulação simples de admin
        if (usuario === 'admin' && senha === '123456') {
            const token = jwt.sign({ id: 1, role: 'admin' }, SECRET, { expiresIn: '1h' });
            return res.status(200).json({ auth: true, token });
        }
        return res.status(401).json({ erro: "Login inválido!" });
    },

    // Rota 2: Cadastrar Participante
    cadastrar: (req, res) => {
        const { nome, email } = req.body;
        if (!nome || !email) {
            return res.status(400).json({ erro: "Nome e Email são obrigatórios." });
        }

        const novo = { id: idCounter++, nome, email };
        participantes.push(novo);

        return res.status(201).json({ mensagem: "Participante cadastrado!", participante: novo });
    },

    // Rota 3: Listar Participantes
    listar: (req, res) => {
        return res.status(200).json({ total: participantes.length, participantes });
    },

    // Rota 4: Excluir Participante
    excluir: (req, res) => {
        const { id } = req.params;
        const index = participantes.findIndex(p => p.id == id);

        if (index === -1) return res.status(404).json({ erro: "Participante não encontrado." });

        participantes.splice(index, 1);
        return res.status(200).json({ mensagem: "Participante removido com sucesso." });
    },

    // Rota 5: Realizar Sorteio (A Lógica Principal)
    realizarSorteio: (req, res) => {
        // Regra: Mínimo 3 participantes
        if (participantes.length < 3) {
            return res.status(400).json({ erro: "Mínimo de 3 participantes para o sorteio." });
        }

        const tiradores = [...participantes]; // Cópia da lista
        let recebedores = [...participantes]; // Outra cópia para embaralhar
        let sorteioValido = false;

        // Loop para garantir que ninguém tire a si mesmo
        while (!sorteioValido) {
            // Algoritmo de embaralhamento (Fisher-Yates simplificado)
            recebedores.sort(() => Math.random() - 0.5);

            sorteioValido = true;
            for (let i = 0; i < tiradores.length; i++) {
                if (tiradores[i].id === recebedores[i].id) {
                    sorteioValido = false; // Opa, alguém tirou a si mesmo, tenta de novo!
                    break;
                }
            }
        }

        // Monta o resultado final
        resultadoSorteio = tiradores.map((pessoa, index) => {
            return {
                quem_tirou: pessoa.nome,
                tirou: recebedores[index].nome
            };
        });

        return res.status(200).json({
            mensagem: "Sorteio realizado com sucesso!",
            resultado: resultadoSorteio // Em prod, não mostraria isso público, mas pra atividade serve
        });
    }
};