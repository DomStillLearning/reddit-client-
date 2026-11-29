function ActionButton({ icon, label, pressed, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      className={`action-button${pressed ? " action-button--on" : ""}`}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={pressed}
    >
      <span aria-hidden="true">{icon}</span>
      {label !== undefined && <span>{label}</span>}
    </button>
  );
}

export default ActionButton;