// Atalho: pega um elemento da página pelo seletor
const $ = (s) => document.querySelector(s);

// ===== GUARDAR DADOS NO NAVEGADOR (continuam depois de fechar a página) =====
function ler(chave, padrao) {
    try { return JSON.parse(localStorage.getItem(chave)) || padrao; } catch (e) { return padrao; }
}
function salvar(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
}

// Mostra uma mensagem rápida embaixo da tela
function avisar(texto) {
    $('#mensagem')?.remove();
    const div = document.createElement('div');
    div.id = 'mensagem';
    div.textContent = texto;
    document.body.append(div);
    setTimeout(() => div.remove(), 3500);
}

// Evita que um texto digitado vire código HTML
const limpar = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 2026-10-05 -> 05/10/2026
const dataBR = (d) => d.split('-').reverse().join('/');
// Tira acentos, para a busca ficar mais fácil
const simples = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Reservas: usadas nas telas 12 e 14
const quadra = 'Quadra poliesportiva';
let reservas = ler('sice-reservas', [
    { data: '2026-10-05', ini: '08:00', fim: '10:00', evento: 'Treino de Vôlei', resp: 'Ana Clara Souza', ambiente: quadra, status: 'Confirmado' },
    { data: '2026-10-07', ini: '14:00', fim: '16:00', evento: 'Aula de Educação Física', resp: 'Bruno Ferreira', ambiente: quadra, status: 'Confirmado' },
    { data: '2026-10-12', ini: '18:00', fim: '20:00', evento: 'Campeonato Interno', resp: 'Carla Mendes', ambiente: quadra, status: 'Confirmado' },
    { data: '2026-10-18', ini: '15:00', fim: '17:00', evento: 'Treino de Futsal', resp: 'Diego Oliveira', ambiente: quadra, status: 'Pendente' },
    { data: '2026-10-22', ini: '08:00', fim: '10:00', evento: 'Aula de Vôlei', resp: 'Elisa Santos', ambiente: quadra, status: 'Confirmado' }
]);

// =====================================================
// BARRA DE PESQUISA DO CABEÇALHO
// =====================================================
function pesquisar(e) {
    e.preventDefault();
    const texto = $('.barraPesquisa input').value;
    if ($('#busca-usuario')) { $('#busca-usuario').value = texto; return mostrarUsuarios(); }
    document.querySelectorAll('.tela tbody tr').forEach((tr) => tr.hidden = !simples(tr.textContent).includes(simples(texto)));
}
$('.barraPesquisa form').addEventListener('submit', pesquisar);
$('.botao-pesquisa').addEventListener('click', pesquisar);

