// =====================================================
// TELAS 16 e 17: EDITAR MATERIAL E AMBIENTE
// (precisa do comum.js: $, ler, salvar, avisar)
// =====================================================
const form = $('main form'); // o formulário da página
const campos = [...form.querySelectorAll('input, select, textarea')]; // todos os campos, na ordem
const chave = 'sice-' + form.id; // nome com que os dados ficam guardados no navegador

// Ao abrir, coloca nos campos o que foi salvo antes (se tiver)
ler(chave, []).forEach((valor, i) => campos[i].value = valor);

// Botão "Salvar alterações"
form.addEventListener('submit', (e) => {
    e.preventDefault(); // não recarrega a página
    salvar(chave, campos.map((c) => c.value)); // guarda o valor de cada campo
    avisar('Alterações salvas!');
});

// Botão "Excluir"
$('#btn-excluir').addEventListener('click', () => {
    if (!confirm('Tem certeza que deseja excluir?')) return; // pergunta antes
    campos.forEach((c) => c.value = ''); // limpa os campos
    salvar(chave, campos.map(() => ''));
    avisar('Excluído.');
});

// Contador de letras da descrição (ex.: 42/500)
const descricao = $('#e-descricao');
const contador = $('#contador-descricao');
function atualizarContador() { contador.textContent = descricao.value.length + '/500'; }
descricao.addEventListener('input', atualizarContador);
atualizarContador();
