const SIZE_PX = {
  small: 20,
  medium: 32,
  large: 48,
};

function LoadingSpinner({ size = 'medium', text = 'Loading…' }) {
  const px = SIZE_PX[size] ?? SIZE_PX.medium;

  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-12 text-ink/70">
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        className="animate-spin text-rust"
        aria-hidden="true"
      >
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
      </svg>
      <p className="font-body text-sm">{text}</p>
      <span className="sr-only">{text}</span>
    </div>
  );
}

export default LoadingSpinner;
