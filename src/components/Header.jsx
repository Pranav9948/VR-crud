const Header = ({ title, subtitle }) => {
  return (
    <header className="header">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="d-none d-md-flex align-items-center gap-3">
          <span className="text-muted small">
            <i className="bi bi-calendar3 me-1"></i>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
