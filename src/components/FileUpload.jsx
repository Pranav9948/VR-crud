import { useRef } from 'react';

const FileUpload = ({
  label,
  name,
  inputValue = '',
  onInputChange,
  onFileChange,
  showInput = true,
  accept = '.jpg,.jpeg,.png',
  required = false,
  uploaded = false,
}) => {
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];

      if (!validTypes.includes(file.type)) {
        alert('Only JPG, JPEG, PNG files are allowed!');
        e.target.value = '';
        return;
      }

      if (file.size > 1024 * 1024) {
        alert('File size must be less than 1MB!');
        e.target.value = '';
        return;
      }

      onFileChange && onFileChange(name, file);
    }
  };

  return (
    <div className="mb-3">
      <label className="form-label fw-medium">
        {label} {required && <span className="text-danger">*</span>}
      </label>

      <div className="input-group">
        {showInput && (
          <input
            type="text"
            name={name}
            value={inputValue}
            onChange={onInputChange}
            className="form-control"
            placeholder={`Enter ${label}`}
          />
        )}

        <button
          type="button"
          className={`btn ${uploaded ? 'btn-success' : 'btn-outline-primary'}`}
          onClick={handleUploadClick}
        >
          <i
            className={`bi ${uploaded ? 'bi-check-circle' : 'bi-upload'} me-1`}
          ></i>
          {uploaded ? 'Uploaded' : 'Upload'}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
};

export default FileUpload;
