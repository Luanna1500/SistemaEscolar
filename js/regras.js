function validarCampoVazio(valor){

    return valor.trim() !== "";
}

function salaDuplicada(nomeSala){

    return salas.some(
        sala =>
        sala.nome.toLowerCase() ===
        nomeSala.toLowerCase()
    );
}

function obterPresenca(
    alunoId,
    data
){

    return presencas.find(
        presenca =>
        presenca.alunoId == alunoId &&
        presenca.data == data
    );
}

function podeAlterar(data){

    const hoje =
    new Date()
    .toISOString()
    .split("T")[0];

    return data === hoje;
}