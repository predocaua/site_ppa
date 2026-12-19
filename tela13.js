// =====================================================
// TELA 13: USUÁRIOS
// =====================================================
let usuarios = ler('sice-usuarios', [
    ['Ana Clara Souza', '2024123456', 'ana.souza', 'Estudante', '(77) 98812-3456'],
    ['Bruno Ferreira', '2023123789', 'bruno.ferreira', 'Professor', '(77) 99123-4567'],
    ['Carla Mendes', '2024011122', 'carla.mendes', 'Estudante', '(77) 99234-5678'],
    ['Diego Oliveira', '2023109876', 'diego.oliveira', 'Servidor', '(77) 99345-6789'],
    ['Elisa Santos', '2024223344', 'elisa.santos', 'Estudante', '(77) 99456-7890'],
    ['Fernando Lima', '2023115566', 'fernando.lima', 'Professor', '(77) 99567-8901']
].map(([nome, matricula, email, perfil, telefone]) => ({ nome, matricula, email: email + '@ifba.edu.br', perfil, telefone })));
let escolhido = null; // usuário que está sendo editado ou excluído
const campos = ['nome', 'matricula', 'email', 'perfil', 'telefone'];

function mostrarUsuarios() {
    const busca = simples($('#busca-usuario').value), perfil = $('#filtro-perfil').value;
    const lista = usuarios.filter((u) => simples(u.nome + u.matricula + u.email).includes(busca) && (!perfil || u.perfil === perfil));
    $('#linhas-usuarios').innerHTML = lista.map((u) => {
        const i = usuarios.indexOf(u);
        return `<tr>${campos.map((c) => `<td>${limpar(u[c])}</td>`).join('')}
            <td style="white-space:nowrap"><button class="icone positiveButton" data-editar="${i}" title="Editar"><i class="fa fa-pencil"></i></button>
            <button class="icone negativeButton" data-excluir="${i}" title="Excluir"><i class="fa fa-trash"></i></button></td></tr>`;
    }).join('');
    $('#total-usuarios').textContent = `Mostrando ${lista.length} de ${usuarios.length} usuários`;
}
function fecharCaixas() {
    $('#caixa-editar').classList.add('escondido');
    $('#caixa-excluir').classList.add('escondido');
}
$('#linhas-usuarios').addEventListener('click', (e) => {
    const botao = e.target.closest('button');
    if (!botao) return;
    fecharCaixas();
    const editar = botao.dataset.editar !== undefined;
    escolhido = usuarios[editar ? botao.dataset.editar : botao.dataset.excluir];
    if (editar) campos.forEach((c) => $('#u-' + c).value = escolhido[c]);
    else $('#nome-excluir').textContent = escolhido.nome;
    const caixa = $(editar ? '#caixa-editar' : '#caixa-excluir');
    caixa.classList.remove('escondido');
    caixa.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
$('#form-usuario').addEventListener('submit', (e) => {
    e.preventDefault();
    campos.forEach((c) => escolhido[c] = $('#u-' + c).value);
    salvar('sice-usuarios', usuarios);
    mostrarUsuarios(); fecharCaixas(); avisar('Alterações salvas!');
});
$('#confirmar-excluir').addEventListener('click', () => {
    usuarios = usuarios.filter((u) => u !== escolhido);
    salvar('sice-usuarios', usuarios);
    mostrarUsuarios(); fecharCaixas(); avisar('Usuário excluído.');
});
document.querySelectorAll('.cancelar').forEach((b) => b.addEventListener('click', fecharCaixas));
$('#busca-usuario').addEventListener('input', mostrarUsuarios);
$('#filtro-perfil').addEventListener('change', mostrarUsuarios);
$('#busca-usuario').form.addEventListener('submit', (e) => e.preventDefault());

mostrarUsuarios();

// Ao abrir a tela, o primeiro usuário já vem selecionado (editar e excluir visíveis)
escolhido = usuarios[0];
if (escolhido) {
    campos.forEach((c) => $('#u-' + c).value = escolhido[c]); // preenche o formulário de edição
    $('#nome-excluir').textContent = escolhido.nome; // nome no aviso de exclusão
    $('#caixa-editar').classList.remove('escondido');
    $('#caixa-excluir').classList.remove('escondido');
}
