import '../styles/textfield.css';

const TextField = ({ label, type, required, value, onChange }) => {
  return (
    <div className="input-container">
      <label htmlFor={label}>
        {label}
        {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      <input
        type={type}
        id={label}
        placeholder={`Enter ${label}`}
        required={required}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default TextField;
