import { Link } from 'react-router-dom';
import Card from '../shared/Card';

function PostCard({ post }) {
  return (
    <Card as="article" pinned className="transition-transform duration-150 hover:-translate-y-0.5">
      <p className="mb-1 font-mono text-xs uppercase tracking-wider text-sage">
        Notice #{post.id}
      </p>
      <h3 className="mb-2 font-display text-xl font-semibold leading-snug text-ink">
        <Link
          to={`/posts/${post.id}`}
          className="hover:text-rust focus-visible:text-rust"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mb-4 font-body text-sm leading-relaxed text-ink/75">
        {post.body.length > 120 ? `${post.body.slice(0, 120)}…` : post.body}
      </p>
      <Link
        to={`/posts/${post.id}`}
        className="font-body text-sm font-semibold text-rust hover:underline"
      >
        Read notice →
      </Link>
    </Card>
  );
}

export default PostCard;
