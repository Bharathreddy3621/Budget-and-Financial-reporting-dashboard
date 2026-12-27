function AuthField({ id, label, type = 'text', value, onChange, autoComplete, required = true }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
      />
    </div>
  )
}

export default AuthField
