import { useMemo, useState } from 'react';
import useFetch from '../../hooks/useFetch';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import Input from '../shared/Input';
import PostCard from './PostCard';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

function PostList({ limit }) {
  const { data: posts, loading, error, refetch } = useFetch(POSTS_URL);
  const [query, setQuery] = useState('');

  const visiblePosts = useMemo(() => {
    if (!posts) return [];
    const filtered = query.trim()
      ? posts.filter((p) =>
          p.title.toLowerCase().includes(query.trim().toLowerCase())
        )
      : posts;
    return limit ? filtered.slice(0, limit) : filtered;
  }, [posts, query, limit]);

  if (loading) return <LoadingSpinner text="Pulling notices from the board…" />;
  if (error)
    return (
      <ErrorMessage
        message={`Couldn't load notices: ${error}`}
        onRetry={refetch}
      />
    );

  return (
    <div>
      {!limit && (
        <div className="mb-6 max-w-sm">
          <Input
            name="post-search"
            label="Search notices"
            placeholder="Search by title…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      {visiblePosts.length === 0 ? (
        <p className="font-body text-ink/70">No notices match your search.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;
