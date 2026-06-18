function registrarPresenca(){

    const alunoId =
    document.getElementById(
        "alunoPresenca"
    ).value;

    const data =
    document.getElementById(
        "dataPresenca"
    ).value;

    const presente =
    document.getElementById(
        "statusPresenca"
    ).value === "true";

    if(!alunoId){

        return mostrarMensagem(
            "Selecione um aluno",
            "danger"
        );

    }

    if(!data){

        return mostrarMensagem(
            "Informe uma data",
            "danger"
        );

    }

    let registro =
    obterPresenca(
        alunoId,
        data
    );

    if(registro){

        let justificativa = "";

        if(!podeAlterar(data)){

            justificativa =
            prompt(
                "Informe a justificativa da alteração:"
            );

            if(
                !justificativa ||
                justificativa.trim() === ""
            ){

                return mostrarMensagem(
                    "Justificativa obrigatória",
                    "danger"
                );

            }

        }

        registro.historico.push({

            presente,

            justificativa,

            timestamp:
            new Date()
            .toLocaleString()

        });

    }else{

        registro = {

            alunoId,

            data,

            historico:[
                {
                    presente,
                    justificativa:
                    "Registro inicial",
                    timestamp:
                    new Date()
                    .toLocaleString()
                }
            ]

        };

        presencas.push(
            registro
        );

    }

    salvarDados(
        "presencas",
        presencas
    );

    renderizarPresencas();

    gerarRelatorios();

    mostrarMensagem(
        "Presença registrada com sucesso"
    );

}