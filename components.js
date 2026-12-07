class MiSidebar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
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
                <li><a>Fonts used</a></li>
                <li><a>Tutorials followed</a></li>
                <li><a>Took Inspiration from</a></li>
              </ul>
            </details>
          </div>
        </div>
        <div class="post-it">
          <h1>Socials</h1>
          <ul>
            <li><a href="https://www.instagram.com/piquimachay/" target="_blank">Instagram</a></li>
            <li><a href="https://www.tiktok.com/@piquimachay" target="_blank">TikTok</a></li>
          </ul>
        </div>
      </div>
    `;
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