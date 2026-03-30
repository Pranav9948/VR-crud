const FormInput = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  options = [],
  rows = 3,
}) => {
  const inputId = `input-${name}`;

  if (type === 'select') {
    return (
      <div className="mb-3">
        <label htmlFor={inputId} className="form-label fw-medium">
          {label} {required && <span className="text-danger">*</span>}
        </label>
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          className="form-select"
          required={required}
        >
          <option value="">Select {label}</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <div className="mb-3">
        <label htmlFor={inputId} className="form-label fw-medium">
          {label} {required && <span className="text-danger">*</span>}
        </label>
        <textarea
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          className="form-control"
          placeholder={placeholder}
          required={required}
          rows={rows}
        />
      </div>
    );
  }

  return (
    <div className="mb-3">
      <label htmlFor={inputId} className="form-label fw-medium">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <input
        type={type}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        className="form-control"
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
};

export default FormInput;
