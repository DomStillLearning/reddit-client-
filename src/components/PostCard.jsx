import { useState } from 'react';
import Avatar from "./Avatar";
import PostActions from "./PostActions";
import CommentList from "./CommentList";
import PostImage from "./PostImage";
import PostVideo from "./PostVideo";

function PostCard({ post }) {
  const [vote, setVote] = useState(null); // "up", "down" or null
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);

  function handleVote(type) {
    setVote(vote === type ? null : type);
  }

  const likeCount = post.likes + (vote === "up" ? 1 : 0);
  const dislikeCount = post.dislikes + (vote === "down" ? 1 : 0);  

  return (
    <article
  className={`post-card${post.type === "status" ? " post-card--status" : ""}`}
    >
      <header className="post-card__header">
        <Avatar src={post.avatar} name={post.author} />
        <span className="post-card__author">{post.author}</span>
      </header>
      <p className="post-card__text">{post.text}</p>
      {post.type !== "status" && (
        post.video ? (
          <PostVideo src={post.video} label={post.videoLabel} />
        ) : (
          <PostImage src={post.image} alt={post.imageAlt} />
        )
      )}
      <PostActions
        vote={vote}
        likeCount={likeCount}
        dislikeCount={dislikeCount}
        onVote={handleVote}
        commentCount={post.comments?.length || 0}
        onToggleComments={() => setShowComments(!showComments)}
        saved={saved}
        onToggleSaved={() => setSaved(!saved)}
      />
      {showComments && <CommentList comments={post.comments || []} />}
    </article>
  );
};

export default PostCard;