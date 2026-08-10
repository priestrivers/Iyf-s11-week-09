import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useLocalStorage from '../hooks/useLocalStorage';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import ErrorMessage from '../components/shared/ErrorMessage';
import Button from '../components/shared/Button';
import Card from '../components/shared/Card';

function PostDetail() {
  const { postId } = useParams();
  const {
    data: post,
    loading,
    error,
    refetch,
  } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  const [likedIds, setLikedIds] = useLocalStorage('communityhub:liked-posts', []);
  const isLiked = likedIds.includes(Number(postId));

  const toggleLike = () => {
    setLikedIds((prev) =>
      isLiked
        ? prev.filter((id) => id !== Number(postId))
        : [...prev, Number(postId)]
    );
  };

  if (loading) return <LoadingSpinner text="Fetching that notice…" />;
  if (error)
    return <ErrorMessage message={`Couldn't load this notice: ${error}`} onRetry={refetch} />;
  if (!post) return null;

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/posts" className="mb-6 inline-block font-body text-sm font-semibold text-rust hover:underline">
        &larr; Back to all notices
      </Link>

      <Card as="article" pinned className="p-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-wider text-sage">
          Notice #{post.id}
        </p>
        <h1 className="mb-4 font-display text-3xl font-bold leading-tight text-ink">
          {post.title}
        </h1>
        <p className="mb-8 whitespace-pre-line font-body leading-relaxed text-ink/80">
          {post.body}
        </p>

        <Button
          variant={isLiked ? 'secondary' : 'outline'}
          size="small"
          onClick={toggleLike}
          aria-pressed={isLiked}
        >
          {isLiked ? '♥ Liked' : '♡ Like this notice'}
        </Button>
      </Card>
    </div>
  );
}

export default PostDetail;
