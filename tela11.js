let calendario = document.getElementById("diasCalendario");
let nomeMes = document.getElementById("nomeMes");

let dataInicio = document.getElementById("dataInicio");
let dataFim = document.getElementById("dataFim");

let ambiente = document.getElementById("ambienteCalendario");
let listaEventos = document.getElementById("listaEventos");

let formulario = document.getElementById("formEvento");

let hoje = new Date();

let mes = hoje.getMonth();
let ano = hoje.getFullYear();

let eventos = [];

let diaSelecionado = "";

eventos.push({
    nome: "Aula de Vôlei",
    ambiente: "Quadra Poliesportiva",
    data: "2026-12-18",
    inicio: "08:00",
    fim: "10:00"
});

eventos.push({
    nome: "Treino de Futsal",
    ambiente: "Quadra Poliesportiva",
    data: "2026-12-18",
    inicio: "14:00",
    fim: "16:00"
});

function gerarCalendario() {

    calendario.innerHTML = "";
    let primeiroDia = new Date(ano, mes, 1);
    let ultimoDia = new Date(ano, mes + 1, 0);
    let quantidadeDias = ultimoDia.getDate();
    let diaSemana = primeiroDia.getDay();
    let meses = [
        "Janeiro", "Fevereiro", "Março",
        "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro",
        "Outubro", "Novembro", "Dezembro"
    ];

    nomeMes.textContent = meses[mes] + " de " + ano;
    let linha = document.createElement("tr");
    for (let i = 0; i < diaSemana; i++) {

        let celula = document.createElement("td");

        linha.appendChild(celula);

    }
    for (let dia = 1; dia <= quantidadeDias; dia++) {

        let celula = document.createElement("td");

        let botao = document.createElement("button");

        botao.textContent = dia;

        botao.type = "button";

        let dataCompleta = ano + "-" +
            String(mes + 1).padStart(2, "0") + "-" +
            String(dia).padStart(2, "0");

        for (let i = 0; i < eventos.length; i++) {

            if (
                eventos[i].data == dataCompleta &&
                eventos[i].ambiente == ambiente.value
            ) {

                botao.textContent = dia + " (Ocupado)";

            }

        }

        if (diaSelecionado == dataCompleta) {

            botao.textContent = dia + " (Selecionado)";

        }
        botao.addEventListener("click", function() {

            diaSelecionado = dataCompleta;

            dataInicio.value = dataCompleta;
            dataFim.value = dataCompleta;

            gerarCalendario();

            mostrarEventos(dataCompleta);

        });

        celula.appendChild(botao);

        linha.appendChild(celula);

        if ((dia + diaSemana) % 7 == 0) {

            calendario.appendChild(linha);

            linha = document.createElement("tr");

        }

    }
    if (linha.children.length > 0) {

        while (linha.children.length < 7) {

            let celula = document.createElement("td");

            linha.appendChild(celula);

        }

        calendario.appendChild(linha);

    }

}

document.getElementById("mesAnterior").addEventListener("click", function() {

    mes--;

    if (mes < 0) {

        mes = 11;
        ano--;

    }

    gerarCalendario();

});

document.getElementById("mesProximo").addEventListener("click", function() {

    mes++;

    if (mes > 11) {

        mes = 0;
        ano++;

    }

    gerarCalendario();

});

ambiente.addEventListener("change", function() {

    gerarCalendario();

});

function mostrarEventos(data) {

    listaEventos.innerHTML = "";

    let encontrou = false;

    for (let i = 0; i < eventos.length; i++) {

        if (
            eventos[i].data == data &&
            eventos[i].ambiente == ambiente.value
        ) {

            encontrou = true;

            let paragrafo = document.createElement("p");

            paragrafo.textContent =
                eventos[i].inicio + " - " +
                eventos[i].fim + " | " +
                eventos[i].nome;

            listaEventos.appendChild(paragrafo);

        }

    }

    if (encontrou == false) {

        listaEventos.textContent =
            "Nenhum evento cadastrado para esta data.";

    }

}

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nomeEvento").value;

    let tipo = document.getElementById("tipoEvento").value;

    let local = document.getElementById("ambiente").value;

    let inicioData = dataInicio.value;

    let fimData = dataFim.value;

    let inicio = document.getElementById("horaInicio").value;

    let fim = document.getElementById("horaFim").value;

    let descricao = document.getElementById("descricao").value;

    let observacoes = document.getElementById("observacoes").value;

    if (inicioData == "" || fimData == "") {

        alert("Preencha as datas do evento!");

        return;

    }

    if (fimData < inicioData) {

        alert("A data final não pode ser anterior à inicial!");

        return;

    }

    if (fim <= inicio) {

        alert("O horário final deve ser maior que o inicial!");

        return;

    }

    for (let i = 0; i < eventos.length; i++) {

        if (
            eventos[i].data == inicioData &&
            eventos[i].ambiente == local &&
            inicio < eventos[i].fim &&
            fim > eventos[i].inicio
        ) {

            alert("Esse horário já está ocupado!");

            return;

        }

    }

    let novoEvento = {

        nome: nome,
        tipo: tipo,
        ambiente: local,
        data: inicioData,
        dataFim: fimData,
        inicio: inicio,
        fim: fim,
        descricao: descricao,
        observacoes: observacoes

    };

    eventos.push(novoEvento);

    alert("Evento agendado com sucesso!");

    ambiente.value = local;

    diaSelecionado = inicioData;

    let partes = inicioData.split("-");

    ano = Number(partes[0]);
    mes = Number(partes[1]) - 1;

    gerarCalendario();

    mostrarEventos(inicioData);

    formulario.reset();

});

formulario.addEventListener("reset", function() {

    diaSelecionado = "";

    setTimeout(function() {

        gerarCalendario();

        listaEventos.textContent =
            "Selecione uma data no calendário.";

    }, 0);

});


gerarCalendario();
