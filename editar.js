
const urlBackend = "https://musicas-top-demaize.vercel.app"

const parametros = new URLSearchParams(window.location.search)
const id = parametros.get("id")

const inputTitulo = document.getElementById("titulo")
const inputArtista = document.getElementById("artista")
const inputGenero = document.getElementById("genero")
const inputAno = document.getElementById("ano")
const inputDuracao = document.getElementById("duracao")
const botaoSalvar = document.getElementById("botaoSalvar")

async function buscarMusica() {
    if (!id) {
        alert("ID da música não encontrado.")
        return
    }

    try {
        const resposta = await fetch(`${urlBackend}/musica/${id}`)

        if (!resposta.ok) {
            throw new Error("Erro ao buscar música.")
        }

        const musica = await resposta.json()

        if (!musica) {
            throw new Error("Música não encontrada.")
        }

        inputTitulo.value = musica.titulo
        inputArtista.value = musica.artista
        inputGenero.value = musica.genero
        inputAno.value = musica.ano
        inputDuracao.value = musica.duracao

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível carregar os dados da música.")
    }
}

async function salvarAlteracoes() {
    if (
        inputTitulo.value.trim() === "" ||
        inputArtista.value.trim() === "" ||
        inputGenero.value.trim() === "" ||
        inputAno.value === "" ||
        inputDuracao.value === ""
    ) {
        alert("Preencha todos os campos!")
        return
    }

    const musica = {
        titulo: inputTitulo.value.trim(),
        artista: inputArtista.value.trim(),
        genero: inputGenero.value.trim(),
        ano: inputAno.valueAsNumber,
        duracao: inputDuracao.valueAsNumber
    }

    try {
        const resposta = await fetch(`${urlBackend}/editar/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musica)
        })

        const resultado = await resposta.json()

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || "Erro ao editar música.")
        }

        alert(resultado.mensagem)
        window.location.href = "index.html"

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível salvar as alterações.")
    }
}

botaoSalvar.addEventListener("click", salvarAlteracoes)

buscarMusica()
