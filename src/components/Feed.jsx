import PostCard from "./PostCard";

function Feed({ posts }) {
  if (posts.length === 0) {
    return <p className="feed__empty">No posts found.</p>;
  }

  return (
    <main className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  );
}

export default Feed;