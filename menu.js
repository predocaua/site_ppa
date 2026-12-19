// ===== MENU LATERAL =====
// Pega o <nav class="menu-lateral"> da página
const menuLateral = document.querySelector(".menu-lateral");

// Chamada pelo botão ☰ (onclick="abrirMenu()")
function abrirMenu() {
  if (window.event) window.event.preventDefault(); // o link href="#" não rola a página
  menuLateral.classList.add("aberto"); // a classe "aberto" faz o menu aparecer (veja telas.css)
}

// Chamada pelo link "fechar" (onclick="fecharMenu()")
function fecharMenu() {
  if (window.event && window.event.type === "click")
    window.event.preventDefault();
  menuLateral.classList.remove("aberto"); // tira a classe e o menu some
}

// A tecla Esc também fecha o menu
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharMenu();
});
