let objetos = [
    { nome: "Garrafa azul", local: "Laboratório 2", categoria: "Acessórios", data: "2026-11-25", descricao: "Tem um adesivo na tampa." },
    { nome: "Estojo preto", local: "Biblioteca", categoria: "Material escolar", data: "2026-11-26", descricao: "Fecho vermelho." }
];


let listaObjetos = document.getElementById("lista-objetos");



function cadastrarObjeto() {
    let Novonome = document.getElementById("nome").value;
    let Novolocal = document.getElementById("local").value;
    let Novacategoria = document.getElementById("categoria").value;
    let Novocampo = document.getElementById("data").value;
    let Novadescricao = document.getElementById("descricao").value;

    if (Novonome === "" || Novolocal === "" || Novocampo === "" || Novacategoria === "") {
        return;
    }


    let novoObjeto = {
        nome: Novonome,
        local: Novolocal,
        categoria: Novacategoria,
        data: Novocampo,
        descricao: Novadescricao
    }

    objetos.push(novoObjeto);
    MostrarObjetos()
}



function MostrarObjetos() {



    let html = "";

    for (let objeto of objetos) {
        html += `
                <li>
                    <span class="categoria">${objeto.categoria}</span>
                    <h3>${objeto.nome}</h3>
                    <p class="detalhes">${objeto.local} - ${objeto.data}</p>
                    <p>${objeto.descricao}</p>
                    <button onclick="deletar('${objeto.nome}')">Deletar</button>
                    <button onclick="atualizar('${objeto.nome}')">Atualizar</button>
                </li>
        `;

    }

    listaObjetos.innerHTML = html

}



function deletar(nome) {
    let querDeletar = confirm("Deseja mesmo deletar o " + nome + " da lista?");

    if (querDeletar === false) {
        return;
    }

    objetos = objetos.filter((item) => item.nome !== nome);

    

    MostrarObjetos();
}

function atualizar(nome) {
    let I = objetos.findIndex(item => item.nome === nome)

    document.getElementById("nome").value = objetos[I].nome
    document.getElementById("local").value = objetos[I].local
    document.getElementById("categoria").value = objetos[I].categoria
    document.getElementById("data").value = objetos[I].data

    document.getElementById("botaoCadastrar").innerText = "Salvar";

}

MostrarObjetos()