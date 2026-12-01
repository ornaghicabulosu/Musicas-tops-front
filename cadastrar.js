
const urlBackend = "https://musicas-top-demaize.vercel.app"

const inputTitulo = document.getElementById("titulo")
const inputArtista = document.getElementById("artista")
const inputGenero = document.getElementById("genero")
const inputAno = document.getElementById("ano")
const inputDuracao = document.getElementById("duracao")
const botaoCadastrar = document.getElementById("botaoCadastrar")

async function cadastrarMusica() {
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
        botaoCadastrar.disabled = true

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

        alert(resultado.mensagem)
        window.location.href = "index.html"

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível cadastrar. Verifique se o Backend e o banco estão funcionando.")
    } finally {
        botaoCadastrar.disabled = false
    }
}

botaoCadastrar.addEventListener("click", cadastrarMusica)
