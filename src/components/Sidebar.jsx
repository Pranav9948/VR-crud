import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'show' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'show' : ''}`}>
        <div className="sidebar-brand">
          <h4>
            <i className="bi bi-building me-2"></i>
            VR ASSURANCE
          </h4>
          <small>Admin Portal</small>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav flex-column">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={onClose}
              >
                <i className="bi bi-people-fill"></i>
                Member Details
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/team"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={onClose}
              >
                <i className="bi bi-diagram-3-fill"></i>
                Team Management
              </NavLink>
            </li>
          </ul>
        </nav>

        <div
          className="sidebar-footer"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1rem 1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          <p className="mb-0">© 2026 VR Assurance</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
