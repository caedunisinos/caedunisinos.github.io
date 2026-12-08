// /js/busca.js
// Injeta a barra de busca abaixo do menu em todas as páginas
document.addEventListener('DOMContentLoaded', function() {
  // Evita duplicar se já existir
  if (document.getElementById('caed-search-bar')) return;

  const nav = document.getElementById('nav') || document.querySelector('header');
  if (!nav) return;

  // Cria a barra
  const bar = document.createElement('div');
  bar.id = 'caed-search-bar';
  bar.className = 'caed-search-bar';
  bar.innerHTML = `
    <div class="caed-search-inner">
      <form action="/pesquisa.html" method="get" role="search">
        <input type="search" name="q" placeholder="Buscar no site do CAED..." aria-label="Buscar no site" required>
        <button type="submit" aria-label="Pesquisar"><i class="fas fa-search"></i></button>
      </form>
    </div>
  `;

  // Insere logo após o header
  nav.insertAdjacentElement('afterend', bar);

  // Adiciona CSS (se não existir)
  if (!document.getElementById('caed-search-bar-style')) {
    const style = document.createElement('style');
    style.id = 'caed-search-bar-style';
    style.textContent = `
      .caed-search-bar {
        background: rgba(69,10,18,.97);
        border-bottom: 1px solid rgba(201,168,76,.15);
        padding: .6rem 1rem;
        position: sticky;
        top: 68px; /* altura do menu fixo */
        z-index: 899;
      }
      .caed-search-inner {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        justify-content: flex-end;
      }
      .caed-search-bar form {
        display: flex;
        gap: .5rem;
        width: 100%;
        max-width: 420px;
      }
      .caed-search-bar input {
        flex: 1;
        padding: .55rem 1rem;
        border: 1px solid rgba(201,168,76,.3);
        border-radius: 3px;
        background: rgba(0,0,0,.3);
        color: #F5EDD8;
        font-family: 'EB Garamond', serif;
        font-size: .95rem;
      }
      .caed-search-bar input:focus {
        outline: none;
        border-color: #C9A84C;
        box-shadow: 0 0 0 2px rgba(201,168,76,.15);
      }
      .caed-search-bar button {
        background: #C9A84C;
        color: #450A12;
        border: none;
        border-radius: 3px;
        padding: .55rem 1rem;
        cursor: pointer;
        font-size: .9rem;
        transition: background .2s;
      }
      .caed-search-bar button:hover {
        background: #E4C87A;
      }
      @media (max-width: 600px) {
        .caed-search-inner { justify-content: center; }
        .caed-search-bar form { max-width: 100%; }
        .caed-search-bar { top: 60px; } /* ajuste para mobile */
      }
    `;
    document.head.appendChild(style);
  }
});
