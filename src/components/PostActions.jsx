import ActionButton from "./ActionButton";
import ShareButton from "./ShareButton";

function PostActions({
  vote,
  likeCount,
  dislikeCount, 
  onVote,
  commentCount,
  onToggleComments,
  saved,
  onToggleSaved,
}) {

  console.log({ likeCount, dislikeCount });
  
  return (
    <div className="post-actions">
      <ActionButton
        icon="👍"
        label={likeCount}
        pressed={vote === "up"}
        onClick={() => onVote("up")}
        ariaLabel="Like"
      />
      <ActionButton
        icon="👎"
        label={dislikeCount}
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

