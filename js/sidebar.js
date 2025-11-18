class CustomSidebar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          left: 0;
          top: 0;
          width: 250px;
          height: 100vh;
          background: #1E40AF;
          color: white;
          z-index: 100;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
          overflow-y: auto;
        }
        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .sidebar-logo {
          font-weight: 700;
          font-size: 1.25rem;
        }

        .sidebar-subtitle {
          display: block;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.9);
          font-weight: 500;
          margin-top: 2px;
          line-height: 1;
        }
        
        .sidebar-menu {
          padding: 1rem 0;
        }
        
        .menu-item {
          padding: 0.75rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          transition: background 0.2s;
          color: white;
          text-decoration: none;
        }
        
        .menu-item:hover {
          background: rgba(255,255,255,0.06);
        }
        
        .menu-item.active {
          background: rgba(255,255,255,0.14);
        }
        
        .menu-item i {
          width: 20px;
          height: 20px;
        }
      </style>
      
      <div class="sidebar-header">
        <i data-feather="users"></i>
        <div>
          <span class="sidebar-logo">OSCA System</span>
          <span class="sidebar-subtitle">Admin Dashboard</span>
        </div>
      </div>
      
      <div class="sidebar-menu">





        <a href="/" class="menu-item active">
          <i data-feather="home"></i>
          <span>Dashboard</span>
        </a>
        <a href="admin-dashboard.html" class="menu-item">
          <i data-feather="settings"></i>
          <span>Admin Dashboard</span>
        </a>
        <a href="seniors-record.html" class="menu-item">
          <i data-feather="file-text"></i>
          <span>Seniors Record</span>
        </a>





        <a href="#" class="menu-item">
          <i data-feather="user-plus"></i>
          <span>OSCA Registration</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="list"></i>
          <span>Registered List</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="clock"></i>
          <span>Pending Request & Track</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="credit-card"></i>
          <span>ID Released Records</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="file-text"></i>
          <span>Reports and Archives</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="bell"></i>
          <span>Announcements</span>
        </a>
        <a href="#" class="menu-item">
          <i data-feather="alert-circle"></i>
          <span>Complaints</span>
        </a>
      </div>

    `;

    // dynamic active link based on current location
    const links = this.shadowRoot.querySelectorAll('.menu-item');
    const rawPath = window.location.pathname || '/';
    const current = rawPath.replace(/^\/+/, ''); // e.g. 'seniors-record.html' or '' for root

    links.forEach(link => {
      const href = link.getAttribute('href') || '';
      // normalize href (remove leading slash)
      const norm = href === '/' ? '' : href.replace(/^\/+/, '');
      if (norm === current || (norm === '' && (current === '' || current === 'index.html'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }

      // update active state on click (useful for SPA without full reload)
      link.addEventListener('click', (e) => {
        // let normal navigation happen for real links; for anchors with href="#", just toggle
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }
}
customElements.define('custom-sidebar', CustomSidebar);