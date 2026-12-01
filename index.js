
import express from "express"
import cors from "cors"
import mysql2 from "mysql2"
import "dotenv/config"

const app = express()

app.use(express.json())
app.use(cors())

const sql = mysql2.createPool({
    host: process.env.HOST_BANCO,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
})

app.get("/", (request, response) => {
    sql.query("SELECT * FROM musicas_luizornaghi", (error, data) => {
        if (error) {
            console.error(error)
            return response.status(500).json({ mensagem: "Erro ao buscar músicas." })
        }

        response.json(data)
    })
})

app.post("/cadastrar", (request, response) => {
    const { titulo, artista, genero, ano, duracao } = request.body

    const comando = "INSERT INTO musicas_luizornaghi (titulo, artista, genero, ano, duracao) VALUES (?, ?, ?, ?, ?)"

    sql.query(comando, [titulo, artista, genero, ano, duracao], (error) => {
        if (error) {
            console.error(error)
            return response.status(500).json({ mensagem: "Erro ao cadastrar música." })
        }

        response.status(201).json({ mensagem: "Música cadastrada com sucesso!" })
    })
})

app.delete("/apagar/:id", (request, response) => {
    const { id } = request.params

    sql.query("DELETE FROM musicas_luizornaghi WHERE id = ?", [id], (error) => {
        if (error) {
            console.error(error)
            return response.status(500).json({ mensagem: "Erro ao apagar música." })
        }

        response.json({ mensagem: "Música apagada com sucesso!" })
    })
})

app.get("/musica/:id", (request, response) => {
    const { id } = request.params

    sql.query("SELECT * FROM musicas_luizornaghi WHERE id = ?", [id], (error, data) => {
        if (error) {
            console.error(error)
            return response.status(500).json({ mensagem: "Erro ao buscar música." })
        }

        if (data.length === 0) {
            return response.status(404).json({ mensagem: "Música não encontrada." })
        }

        response.json(data[0])
    })
})

app.put("/editar/:id", (request, response) => {
    const { id } = request.params
    const { titulo, artista, genero, ano, duracao } = request.body

    const comando = "UPDATE musicas_luizornaghi SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ? WHERE id = ?"

    sql.query(comando, [titulo, artista, genero, ano, duracao, id], (error) => {
        if (error) {
            console.error(error)
            return response.status(500).json({ mensagem: "Erro ao editar música." })
        }

        response.json({ mensagem: "Música alterada com sucesso!" })
    })
})

export default app
