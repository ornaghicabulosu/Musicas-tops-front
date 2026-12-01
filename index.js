
const urlBackend = "https://musicas-top-demaize.vercel.app"

const listaMusicas = document.getElementById("listaMusicas")

async function buscarMusicas() {
    try {
        const resposta = await fetch(urlBackend)

        if (!resposta.ok) {
            throw new Error("Erro ao buscar músicas")
        }

        const musicas = await resposta.json()

        listaMusicas.innerHTML = ""

        if (musicas.length === 0) {
            listaMusicas.textContent = "Nenhuma música cadastrada."
            return
        }

        musicas.forEach((musica) => {
            const artigo = document.createElement("article")
            artigo.className = "musica"

            const titulo = document.createElement("h2")
            titulo.textContent = musica.titulo

            const artista = document.createElement("p")
            artista.className = "artista"
            artista.textContent = musica.artista

            const detalhes = document.createElement("p")
            detalhes.className = "detalhes"
            detalhes.textContent = `${musica.genero} | ${musica.ano} | ${musica.duracao} min`

            const acoes = document.createElement("div")
            acoes.className = "acoes"

            const editar = document.createElement("a")
            editar.className = "editar"
            editar.href = `editar.html?id=${encodeURIComponent(musica.id)}`
            editar.textContent = "Editar"

            const apagar = document.createElement("button")
            apagar.className = "apagar"
            apagar.textContent = "Apagar"
            apagar.addEventListener("click", () => apagarMusica(musica.id))

            acoes.append(editar, apagar)
            artigo.append(titulo, artista, detalhes, acoes)
            listaMusicas.appendChild(artigo)
        })

    } catch (erro) {
        console.error(erro)
        listaMusicas.textContent = "Não foi possível carregar as músicas. Verifique o Backend."
    }
}

async function apagarMusica(id) {
    const confirmou = confirm("Tem certeza que quer apagar essa música?")

    if (!confirmou) return

    try {
        const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
            method: "DELETE"
        })

        const resultado = await resposta.json()

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || "Erro ao apagar música")
        }

        alert(resultado.mensagem)
        await buscarMusicas()

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível apagar a música.")
    }
}

buscarMusicas()
