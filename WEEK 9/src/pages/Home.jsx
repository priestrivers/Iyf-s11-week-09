import { Link } from 'react-router-dom';
import Button from '../components/shared/Button';
import PostList from '../components/Post/PostList';

function Home() {
  return (
    <div>
      <section className="mb-12 border-b-2 border-dashed border-line pb-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-sage">
          The neighborhood board
        </p>
        <h1 className="mb-4 max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Whatever your street needs to know, it goes up here.
        </h1>
        <p className="mb-6 max-w-xl font-body text-ink/75">
          Lost cats, stoop sales, block parties, borrowed ladders that need
          returning — CommunityHub is the corkboard for everything in between.
        </p>
        <div className="flex gap-3">
          <Link to="/create">
            <Button variant="primary">Post a notice</Button>
          </Link>
          <Link to="/posts">
            <Button variant="outline">Browse notices</Button>
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Recently pinned
          </h2>
          <Link to="/posts" className="font-body text-sm font-semibold text-rust hover:underline">
            See all →
          </Link>
        </div>
        <PostList limit={6} />
      </section>
    </div>
  );
}

export default Home;
