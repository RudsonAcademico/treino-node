const http = require("http")

const port = 8030

const server = http.createServer((req, res) => {
    if (req.url === "/home") {
        res.end("<h1>Ola Inmundo</h1>")
    }
})

server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`)
})