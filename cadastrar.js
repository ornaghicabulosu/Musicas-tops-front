
const urlBackend = "https://musicas-top-demaize.vercel.app"

const inputTitulo = document.getElementById("titulo")
const inputArtista = document.getElementById("artista")
const inputGenero = document.getElementById("genero")
const inputAno = document.getElementById("ano")
const inputDuracao = document.getElementById("duracao")

const botaoCadastrar = document.getElementById("botaoCadastrar")

botaoCadastrar.addEventListener("click", cadastrarMusica)

async function cadastrarMusica() {
    if (
        inputTitulo.value === "" ||
        inputArtista.value === "" ||
        inputGenero.value === "" ||
        inputAno.value === "" ||
        inputDuracao.value === ""
    ) {
        alert("Preencha todos os campos!")
        return
    }

    const musica = {
        titulo: inputTitulo.value,
        artista: inputArtista.value,
        genero: inputGenero.value,
        ano: inputAno.valueAsNumber,
        duracao: inputDuracao.valueAsNumber
    }

    try {
        const resposta = await fetch(`${urlBackend}/cadastrar`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musica)
        })

        const resultado = await resposta.json()

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || "Erro ao cadastrar música.")
        }

        alert("Música salva com sucesso!")

        window.location.href = "index.html"

    } catch (erro) {
        alert("Não foi possível salvar a música. Verifique o Backend e a conexão com o banco de dados.")
        console.error(erro)
    }
}
