import colecaofilme from './dados/dados.js';
import express from 'express';

const app = express();

app.get('/filme', (req, res) => {
    res.json(colecaofilme);
});

app.get('/filme/:idfilme', (req, res) => {
    const idFilme = parseInt(req.params.idfilme);
    let mensagemErro = '';
    let filme;

    if (!(isNaN(idFilme))) {
        filme = colecaofilme.find(u => u.id == idFilme);
        if (!filme) {
            mensagemErro = 'filme nao encontrada';
        }
    } else {
        mensagemErro = 'Requisiçao invalida';
    }

    if (filme) {
        res.json(filme);
    } else {
        res.status(404).json({ "erro": mensagemErro });
    }
});

app.listen(8080, () => {
    let data = new Date();
    console.log('servidor iniciado na porta 8080 em: ' + data);
});