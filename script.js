
let tarefas = [];

const campoTarefa = document.getElementById("tarefa");
const campoCategoria = document.getElementById("categoria");
const campoData = document.getElementById("data");
const campoPrioridade = document.getElementById("prioridade");

const listaTarefas = document.getElementById("listaTarefas");

let proximoId = 1;

// ADICIONAR TAREFA
document.getElementById("adicionar").addEventListener("click", function() {

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const tarefa = {
        id: proximoId++,
        nome: nome,
        categoria: campoCategoria.value,
        data: campoData.value,
        prioridade: campoPrioridade.value,
        concluida: false
    };

    tarefas.push(tarefa);

    campoTarefa.value = "";
    campoCategoria.value = "";
    campoData.value = "";
    campoPrioridade.value = "Baixa";

    mostrarTarefas();
});

// MOSTRAR TAREFAS
function mostrarTarefas() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        if (tarefa.concluida) {
            elemento.classList.add("concluida");
        }

        elemento.innerHTML = `
            <div class="tarefa-info">
                <h3>${tarefa.nome}</h3>
                <p>Categoria: ${tarefa.categoria || "Não informada"}</p>
                <p>Data: ${tarefa.data || "Não definida"}</p>
                <p>Prioridade: ${tarefa.prioridade}</p>
            </div>

            <div class="acoes">
                <button class="concluir" onclick="concluirTarefa(${tarefa.id})">
                    ${tarefa.concluida ? "Desmarcar" : "Concluir"}
                </button>

                <button class="editar" onclick="editarTarefa(${tarefa.id})">
                    Editar
                </button>

                <button class="excluir" onclick="excluirTarefa(${tarefa.id})">
                    Excluir
                </button>
            </div>
        `;

        listaTarefas.appendChild(elemento);
    });

    atualizarResumo();
}

// CONCLUIR OU DESMARCAR
function concluirTarefa(id) {

    const tarefa = tarefas.find(function(item) {
        return item.id === id;
    });

    tarefa.concluida = !tarefa.concluida;

    mostrarTarefas();
}

// EXCLUIR
function excluirTarefa(id) {

    tarefas = tarefas.filter(function(tarefa) {
        return tarefa.id !== id;
    });

    mostrarTarefas();
}

// EDITAR
function editarTarefa(id) {

    const tarefa = tarefas.find(function(item) {
        return item.id === id;
    });

    const novoNome = prompt("Digite o novo nome:", tarefa.nome);

    if (novoNome !== null && novoNome.trim() !== "") {
        tarefa.nome = novoNome.trim();
        mostrarTarefas();
    }
}

// ATUALIZAR RESUMO
function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida;
    }).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;

    document.getElementById("concluidas").textContent = concluidas;

    document.getElementById("pendentes").textContent = pendentes;
}

