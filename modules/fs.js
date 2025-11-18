const fs = require("fs");

const path = require("path");
const { escape } = require("querystring");

fs.mkdir(path.join(__dirname, "test"), (error) => {
    if (error) {
        return console.log("Erro", error);
    }
    console.log("Pasta criada com sucesso!");
});

fs.writeFile(path.join(__dirname, "test", "teste.html"), "Olá mundo!", (error) => {
    if (error) {
        return console.log("Erro", error);
    } else {
        console.log("Arquivo criado com sucesso!");
    }
});

fs.appendFile(path.join(__dirname, "test", "teste.html"), "\n\nOlá mundo! Estou aprendendo Node.js", (error) => {
    if (error) {
        console.log("Erro", error);
    }
    console.log("Conteúdo adicionado com sucesso!");
});