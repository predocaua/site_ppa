// =====================================================
// TELA 14: RESERVA DE AMBIENTE
// =====================================================
const hoje = new Date();
let mes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
let diaEscolhido = '';
const doisDigitos = (n) => String(n).padStart(2, '0');

function desenharCalendario() {
    const ano = mes.getFullYear(), m = mes.getMonth();
    const nome = mes.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const hojeTexto = `${hoje.getFullYear()}-${doisDigitos(hoje.getMonth() + 1)}-${doisDigitos(hoje.getDate())}`;
    let dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => `<b>${d}</b>`).join('');
    dias += '<span></span>'.repeat(new Date(ano, m, 1).getDay()); // espaços antes do dia 1
    for (let d = 1; d <= new Date(ano, m + 1, 0).getDate(); d++) {
        const data = `${ano}-${doisDigitos(m + 1)}-${doisDigitos(d)}`;
        dias += `<button type="button" data-dia="${data}" class="${data === diaEscolhido ? 'marcado' : ''}" ${data < hojeTexto ? 'disabled' : ''}>${d}</button>`;
    }
    $('#calendario').innerHTML = `<div class="mes"><button type="button" data-mes="-1">‹</button><strong>${nome}</strong><button type="button" data-mes="1">›</button></div><div class="dias">${dias}</div>`;
}
$('#calendario').addEventListener('click', (e) => {
    const { mes: passo, dia } = e.target.dataset;
    if (passo) mes.setMonth(mes.getMonth() + Number(passo));
    if (dia) diaEscolhido = dia;
    desenharCalendario();
});
// Coloca os pontos e o traço do CPF sozinho
$('#r-cpf').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
});
$('#r-descricao').addEventListener('input', (e) => $('#contador').textContent = e.target.value.length + '/500');
$('#form-reserva').addEventListener('submit', (e) => {
    e.preventDefault();
    const nova = {
        data: diaEscolhido, ini: $('#r-inicio').value, fim: $('#r-fim').value, ambiente: $('#r-ambiente').value,
        evento: $('#r-descricao').value, resp: 'CPF final ' + $('#r-cpf').value.slice(-6), status: 'Pendente'
    };
    if (!nova.data) return avisar('Escolha a data no calendário.');
    if (nova.fim <= nova.ini) return avisar('O horário final precisa ser depois do inicial.');
    const ocupado = reservas.some((r) => r.ambiente === nova.ambiente && r.data === nova.data && nova.ini < r.fim && nova.fim > r.ini);
    if (ocupado) return avisar('Esse ambiente já está reservado nesse horário.');
    reservas.push(nova);
    salvar('sice-reservas', reservas);
    e.target.reset(); diaEscolhido = ''; $('#contador').textContent = '0/500';
    desenharCalendario();
    avisar('Reserva enviada! Ela já aparece no relatório.');
});

desenharCalendario();
