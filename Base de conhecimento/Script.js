let dados = [];

// Função para buscar os dados do arquivo JSON e renderizar os cards na tela.
async function iniciarBusca(){
    // Carrega os dados do JSON apenas se ainda não foram carregados.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar o arquivo data.json:", error);
            return; // Interrompe a execução se houver erro.
        }
    }

    // Pega o elemento do input e o valor digitado, convertendo para minúsculas.
    const searchInput = document.getElementById('searchInput');
    const termoBusca = searchInput.value.toLowerCase();

    // Filtra o array 'dados' com base no termo da busca.
    // A busca verifica se o nome ou a descrição da linguagem incluem o termo pesquisado.
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.Descricao.toLowerCase().includes(termoBusca)
    );
    
    // Chama a função para renderizar apenas os cards filtrados.
    renderizarCards(resultados);
}
    

// Função para criar e exibir os cards no HTML
function renderizarCards(listaDeCards) {
    const cardContainer = document.querySelector('.card-container');
    cardContainer.innerHTML = ''; // Limpa o container de cards antes de adicionar os novos.

    for(let dado of listaDeCards){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML =
             `<h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.Descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        
        cardContainer.appendChild(article);
    }
}
