/*********************************************************************
 * Objetivo: API para realizar o CRUD de dados de livros
 * Data: 23/11/2025
 * Autor: Evanildo Leal
 * Versão: 1.0
 *********************************************************************
 ************Roteiro para instalação das bibliotescas para criar a API***************************
 * ** Express     - npm install express --save - (Para criar a API)
 * ** Cors        - npm install cors --save - (Configurações de acesso a API)
 * ** Body-Parser - npm install body-parser --save - (Configuração para receber dados do body no POST ou PUT)
 *
 *********************************************************************
 *
 * Fastfy
 ************************************************************************/

//Import das bibliotecas para criar a API
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

//Criando o objeto app a ser utilizado na API
const app = express();

//Configura as permissões de cors (Segurança)
app.use((request, response, next) => {
  //Configurações de origem da requisição
  response.header("Access-Control-Allow-Origin", "*");
  //Configuração dos métodos de acesso da API
  response.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  next();
});

app.use(cors());
app.use(bodyParser.json());

//Endpoint: GET
//Retorna livros
app.get("/v1/livraria/livro", async function (request, response) {
  let dadosLivros = {
    livros: [
      { id: 1, title: "Programando com Node.js", price: "200" },
      { id: 2, title: "Mysql", price: "100" },
      { id: 3, title: "HTML e CSS", price: "300" },
    ],
  };

  response.status(200).json(dadosLivros);
});

//Endepoint:

//Retorna livros filtrando por dados
app.get('/v1/livraria/livro/filtro', cors(), async function (request, response) {
    let nomeLivro = request.query.nome
    let isbnLivro = request.query.isbn
    let autorLivro = request.query.autor
  
    console.log('O nome  do livro é:' + nomeLivro)
    console.log('O isbn  do livro é:' + isbnLivro)
    console.log('O autor do livro é:' + autorLivro)


})

//Retorna livro pelo id
app.get('/v1/livraria/livro/:id', cors(), async function(request, response){
  //Recebe a variável via parâmetro(params)
  let idLivro = request.params.id
  
  console.log('o id é:' + idLivro)
})











app.listen(8080, function () {
  console.log("Servidor aguardando novas requisições...");
});
