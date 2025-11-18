const express = require("express") 
const path = require("path")
const app = express()
const { rootPath } = require("get-root-path");

const port = 3030

app.set("view engine", "ejs")

app.get("/home", (req, res) => {
    // res.status(200).send("Olá Mundo! Estou aprendendo Node.js com Express.")
    // res.sendFile(path.join(pathrootPath(), "html", "teste.html"))
    const lista = ["Arroz", "Feijão", "Macarrão", "Farinha"]
    res.render(path.join(rootPath(), "html", "index.ejs"), { teste: "Qualquer Coisa" , comidas: lista})
})

app.listen(port, () => {
    console.log(`Servidor rodando localhost:${port}/home`)
})