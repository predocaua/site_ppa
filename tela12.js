// =====================================================
// TELA 12: RELATÓRIO
// =====================================================
function gerarRelatorio() {
    const de = $('#f-de').value, ate = $('#f-ate').value;
    const ambiente = $('#f-ambiente').value, status = $('#f-status').value;
    // Fica só com as reservas que passam nos filtros
    const lista = reservas
        .filter((r) => r.data >= de && r.data <= ate && (!ambiente || r.ambiente === ambiente) && (!status || r.status === status))
        .sort((a, b) => (a.data + a.ini).localeCompare(b.data + b.ini));
    $('#resumo').textContent = `Período: ${dataBR(de)} a ${dataBR(ate)} | Ambiente: ${ambiente || 'Todos'} | Status: ${status || 'Todos'}`;
    $('#linhas-relatorio').innerHTML = lista.map((r) =>
        `<tr><td>${dataBR(r.data)}</td><td>${r.ini} - ${r.fim}</td><td>${limpar(r.evento)}</td><td>${limpar(r.resp)}</td><td><span class="status ${r.status}">${r.status}</span></td></tr>`
    ).join('') || '<tr><td colspan="5">Nenhum agendamento encontrado.</td></tr>';
    $('#gerado').textContent = 'Gerado em: ' + new Date().toLocaleString('pt-BR') + ' - SICE';
}
$('#form-relatorio').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('#f-de').value > $('#f-ate').value) return avisar('A data inicial é depois da final.');
    gerarRelatorio();
    avisar('Relatório gerado!');
});
// Abre a janela de impressão (escolha "Salvar como PDF")
$('#baixar-pdf').addEventListener('click', () => window.print());

gerarRelatorio();
