import { useState, useEffect, useRef } from 'react';
import Button from '../shared/Button';

/** Day 1 challenge: elapsed-time timer with start/stop/reset. */
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;

    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="rounded-sm bg-panel p-6 text-center shadow-card ring-1 ring-line/70">
      <p className="mb-2 font-mono text-4xl font-medium text-ink" aria-live="polite">
        {mm}:{ss}
      </p>
      <div className="flex justify-center gap-2">
        <Button size="small" onClick={() => setRunning((r) => !r)}>
          {running ? 'Stop' : 'Start'}
        </Button>
        <Button size="small" variant="outline" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  );
}

export default Timer;
