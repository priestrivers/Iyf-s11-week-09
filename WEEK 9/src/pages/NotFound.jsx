import { Link } from 'react-router-dom';
import Button from '../components/shared/Button';

function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-sage">
        Nothing pinned here
      </p>
      <h1 className="mb-4 font-display text-4xl font-bold text-ink">404</h1>
      <p className="mb-8 font-body text-ink/75">
        That notice must have blown off the board. Let's get you back to it.
      </p>
      <Link to="/">
        <Button variant="primary">Back to the board</Button>
      </Link>
    </div>
  );
}

export default NotFound;
