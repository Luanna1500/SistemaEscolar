function mostrarMensagem(
    texto,
    tipo = "success"
){

    document.getElementById(
        "mensagem"
    ).innerHTML = `
        <div class="alert alert-${tipo}">
            ${texto}
        </div>
    `;

    setTimeout(() => {

        document.getElementById(
            "mensagem"
        ).innerHTML = "";

    }, 3000);
}

function atualizarSelectSalas(){

    const select =
    document.getElementById(
        "salaAluno"
    );

    select.innerHTML =
    '<option value="">Selecione uma sala</option>';

    salas.forEach(sala => {

        select.innerHTML += `
            <option value="${sala.id}">
                ${sala.nome}
            </option>
        `;

    });
}

function atualizarSelectAlunos(){

    const select =
    document.getElementById(
        "alunoPresenca"
    );

    select.innerHTML =
    '<option value="">Selecione um aluno</option>';

    alunos.forEach(aluno => {

        select.innerHTML += `
            <option value="${aluno.id}">
                ${aluno.nome}
            </option>
        `;

    });
}

function renderizarSalas(){

    const lista =
    document.getElementById(
        "listaSalas"
    );

    lista.innerHTML = "";

    salas.forEach(sala => {

        lista.innerHTML += `
        <li class="list-group-item">

            ${sala.nome}

            <button
                class="btn btn-danger btn-sm"
                onclick="removerSala(${sala.id})">
                Excluir
            </button>

        </li>
        `;

    });

}

function renderizarAlunos(){

    const lista =
    document.getElementById(
        "listaAlunos"
    );

    lista.innerHTML = "";

    alunos.forEach(aluno => {

        const sala =
        salas.find(
            s => s.id == aluno.salaId
        );

        lista.innerHTML += `
        <li class="list-group-item">

            ${aluno.nome}
            (${sala ? sala.nome : ""})

            <button
                class="btn btn-danger btn-sm"
                onclick="removerAluno(${aluno.id})">
                Excluir
            </button>

        </li>
        `;

    });

}

function renderizarPresencas(){

    const lista =
    document.getElementById(
        "listaPresencas"
    );

    lista.innerHTML = "";

    presencas.forEach(registro => {

        const aluno =
        alunos.find(
            a => a.id == registro.alunoId
        );

        const ultimoRegistro =
        registro.historico[
            registro.historico.length - 1
        ];

        lista.innerHTML += `
        <div class="lista-presenca">

            <strong>
                ${aluno ? aluno.nome : ""}
            </strong>

            <br>

            ${registro.data}

            <br>

            <span class="${
                ultimoRegistro.presente
                ? "presente"
                : "falta"
            }">

                ${
                    ultimoRegistro.presente
                    ? "Presente"
                    : "Falta"
                }

            </span>

        </div>
        `;

    });

}