import ActionButton from "./ActionButton";
import ShareButton from "./ShareButton";

function PostActions({
  vote,
  score,
  onVote,
  commentCount,
  onToggleComments,
  saved,
  onToggleSaved,
}) {
  return (
    <div className="post-actions">
      <ActionButton
        icon="👍"
        label={score}
        pressed={vote === "up"}
        onClick={() => onVote("up")}
        ariaLabel="Like"
      />
      <ActionButton
        icon="👎"
        pressed={vote === "down"}
        onClick={() => onVote("down")}
        ariaLabel="Dislike"
      />
      <ActionButton
        icon="💬"
        label={commentCount}
        onClick={onToggleComments}
        ariaLabel="Show comments"
      />
      <span className="post-actions__spacer" />
      <ActionButton
        icon="⬇️"
        label={saved ? "Saved" : "Save"}
        pressed={saved}
        onClick={onToggleSaved}
        ariaLabel="Save post"
      />
      <ShareButton />
    </div>
  );
}

export default PostActions;   