import { useState } from 'react';
import Avatar from "./Avatar";
import PostActions from "./PostActions";
import CommentList from "./CommentList";

function PostCard({ post }) {
  const [vote, setVote] = useState(null); // "up", "down" or null
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);

  function handleVote(type) {
    setVote(vote === type ? null : type);
  }

  const voteChange = vote === "up" ? 1 : vote === "down" ? -1 : 0;

  return (
    <article className="post-card">
      <header className="post-card__header">
        <Avatar />
        <span className="post-card__author">{post.author}</span>
      </header>
      <p className="post-card__text">{post.text}</p>
      <div className="post-card__image" role="img" aria-label="Post image" />
      <PostActions
        vote={vote}
        score={post.score + voteChange}
        onVote={handleVote}
        commentCount={post.comments?.length ?? 0}
        onToggleComments={() => setShowComments(!showComments)}
        saved={saved}
        onToggleSaved={() => setSaved(!saved)}
      />
      {showComments && <CommentList comments={post.comments || []} />}
    </article>
  );
};

export default PostCard;