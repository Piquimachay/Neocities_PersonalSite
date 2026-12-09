class MiSidebar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <button id="sidebar-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="sidebar">
        <img src="/resources/images/toggle-icon.png" alt="">
      </button>
      <div id="sidebar">
        <div>
          <a href="/">
            <img src="/resources/images/head.png" style="width: 100%;">
          </a>
        </div>
        <div class="container" id="menu">
          <h1>Links</h1>
          <div class="container">
            <details>
              <summary>About</summary>
              <ul>
                <li><a href="/about.html#me">About Me</a></li>
                <li><a href="/about.html#site">About the Site</a></li>
              </ul>
            </details>
          </div>
          <div class="container">
            <details>
              <summary>Blog</summary>
                <details>
                <summary>December</summary>
                <ul>
                <li><a href="/blog/december26/gyus-birthday-map.html">Gyu's Birthday</a></li>
              </ul>
              </details>
            </details>
          </div>
          <div class="container">
            <details>
              <summary>My Creations</summary>
              <ul>
                <li><a>Serani</a></li>
              </ul>
            </details>
          </div>
          <div class="container">
            <details>
              <summary>Shrines</summary>
              <p>There will be some shrines listed here, soon...</p>
            </details>
          </div>
          <div class="container">
            <details>
              <summary>Sitely</summary>
              <ul>
                <li><a href="/sitely/fonts.html">Fonts used</a></li>
                <li><a href="/sitely/tutorials-followed.html">Tutorials followed</a></li>
                <li><a href="/sitely/inspo.html">Took Inspiration from</a></li>
              </ul>
            </details>
          </div>
        </div>
      </div>
    `
    const btn = this.querySelector('#sidebar-toggle');
    const sidebar = this.querySelector('#sidebar');

    const setOpen = (open) => {
      sidebar.classList.toggle('open', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    btn.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));

    // Cierra el menú al tocar un enlace (útil para enlaces con #ancla en la misma página)
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    ;
  }
}

class MiFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer>
        <p>© Piquimachay</p>
      </footer>
    `;
  }
}

// ===== Visor ampliado de polaroids =====
document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.createElement('dialog');
  dialog.className = 'polaroid-lightbox';
  dialog.innerHTML = `
    <div class="polaroidZoomWrap">
      <div class="polaroidZoom"><img alt=""></div>
    </div>`;
  document.body.appendChild(dialog);

  const zoomImg = dialog.querySelector('img');
  const zoomFrame = dialog.querySelector('.polaroidZoom');

  function openPolaroid(polaroid) {
    const img = polaroid.querySelector('img');
    if (!img) return;
    zoomImg.src = img.currentSrc || img.src;
    zoomImg.alt = img.alt;
    const rot = getComputedStyle(polaroid).getPropertyValue('--rot').trim();
    zoomFrame.style.setProperty('--rot', rot || '0deg');
    dialog.showModal();
  }

  // delegación: funciona con cualquier cantidad de polaroids
  document.addEventListener('click', (e) => {
    const polaroid = e.target.closest('.polaroidStatic');
    if (polaroid) openPolaroid(polaroid);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const polaroid = e.target.closest?.('.polaroidStatic');
    if (polaroid) openPolaroid(polaroid);
  });

  // accesibilidad: poder enfocarlas con teclado
  document.querySelectorAll('.polaroidStatic').forEach((p) => {
    p.tabIndex = 0;
    p.setAttribute('role', 'button');
  });

  // cerrar al hacer click fuera de la polaroid
  dialog.addEventListener('click', (e) => {
    if (!e.target.closest('.polaroidZoom')) dialog.close();
  });
});

customElements.define('mi-sidebar', MiSidebar);
customElements.define('mi-footer', MiFooter);