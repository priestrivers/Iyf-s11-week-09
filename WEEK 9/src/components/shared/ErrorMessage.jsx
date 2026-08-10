import Button from './Button';

function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-sm bg-panel p-6 text-center shadow-card ring-1 ring-line/70">
      <span aria-hidden="true" className="text-2xl">
        ⚠️
      </span>
      <p className="font-body text-ink">{message}</p>
      {onRetry && (
        <Button variant="outline" size="small" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
