import Avatar from "./Avatar";

function CommentList({ comments }) {
  if (comments.length === 0) {
    return <p className="comment-list__empty">No comments yet.</p>;
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <li key={comment.id} className="comment">
          <Avatar size={28} src={comment.avatar} name={comment.author} />
          <div>
            <strong>{comment.author}</strong>
            <p>{comment.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default CommentList;