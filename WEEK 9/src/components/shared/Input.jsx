function Input({
  label,
  error,
  as = 'input',
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  name,
  required = false,
  rows = 4,
  ...rest
}) {
  const Field = as === 'textarea' ? 'textarea' : 'input';
  const describedBy = error ? `${name}-error` : undefined;

  return (
    <div className="mb-5">
      {label && (
        <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
          {required && (
            <span className="ml-0.5 text-rust" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <Field
        {...(Field === 'input' ? { type } : { rows })}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[
          'w-full rounded-md border bg-panel px-3 py-2 font-body text-ink placeholder:text-ink/40',
          'focus:outline-none',
          error ? 'border-rust' : 'border-line',
        ].join(' ')}
        {...rest}
      />
      {error && (
        <p id={describedBy} className="mt-1 text-sm text-rust">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
