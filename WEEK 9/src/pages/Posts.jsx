import PostList from '../components/Post/PostList';

function Posts() {
  return (
    <div>
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-sage">
        Full board
      </p>
      <h1 className="mb-6 font-display text-3xl font-bold text-ink">All notices</h1>
      <PostList />
    </div>
  );
}

export default Posts;
