function NewPostButton({ onClick }) {
  return (
    <button
      type="button"
      className="icon-button icon-button--round"
      onClick={onClick}
      aria-label="New post"
    >
      +
    </button>
  );
}

export default NewPostButton;