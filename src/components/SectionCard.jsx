const SectionCard = ({
  id,
  title,
  icon,
  isOpen,
  onToggle,
  children,
  variant = 'primary',
}) => {
  const variantClasses = {
    primary: 'btn-primary',
    danger: 'btn-danger',
    success: 'btn-success',
  };

  return (
    <div className="section-card card shadow-sm mb-4">
      <div
        className="card-header d-flex justify-content-between align-items-center"
        onClick={() => onToggle(id)}
        style={{ cursor: 'pointer' }}
      >
        <h5 className="mb-0 d-flex align-items-center gap-2">
          <span className={`section-icon ${variant}`}>
            <i className={`bi ${icon}`}></i>
          </span>
          {title}
        </h5>
        <i
          className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'} fs-5`}
        ></i>
      </div>
      <div className={`card-body collapse-content ${isOpen ? 'show' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
