const fs = require('fs');
const http = require("http");
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

const urlencodedParser = bodyParser.urlencoded({ extended: true });

app.use(express.static('./')); 


app.get('/', function(req, res) {
    fs.readFile('index.html', function(erro, dado) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(dado);
        res.end();
    });
});

app.post('/confirmar_dados.html', urlencodedParser, function(req, res) {

    const nomeUsuario = req.body.nome;
    const emailUsuario = req.body.email;

    fs.readFile('confirmar_dados.html', 'utf8', function(erro, dado) {
        if (erro) {
            res.writeHead(404).send("Arquivo não encontrado");
        } else {

            let conteudo = dado.toString();

            let htmlPronto = conteudo.replace('{{nome}}', nomeUsuario || '');
            htmlPronto = htmlPronto.replace('{{email}}', emailUsuario || '');
              
            res.send(htmlPronto);
        }
    });
});
app.get('/confirmar_dados.html', function(req, res) {
    res.sendFile(__dirname + '/confirmar_dados.html');
});

app.get('/sobre.html', function(req, res) {
    fs.readFile('sobre.html', function(erro, dado) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(dado);
        res.end();
    });
});
const servidor = app.listen(8080, function() {
    console.log("Servidor rodando em http://localhost:8080");
});

