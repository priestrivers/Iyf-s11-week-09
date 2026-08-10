const SIZES = {
  small: 'px-3 py-1.5 text-sm',
  medium: 'px-4 py-2 text-[15px]',
  large: 'px-6 py-3 text-base',
};

const VARIANTS = {
  primary: 'bg-rust text-panel hover:bg-[#A8451F] disabled:bg-[#D9A183]',
  secondary: 'bg-ink text-panel hover:bg-[#0E211D] disabled:bg-[#5C6E68]',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-panel',
  ghost: 'text-ink hover:bg-[#DED2B7]',
};

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

function Button({
  children,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex items-center justify-center gap-2 rounded font-body font-semibold tracking-wide transition-colors duration-150',
        SIZES[size],
        VARIANTS[variant],
        fullWidth ? 'w-full' : '',
        disabled || loading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer',
      ].join(' ')}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export default Button;
