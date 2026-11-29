function MenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      className="icon-button icon-button--square"
      onClick={onClick}
      aria-label="Menu"
      aria-expanded={open}
    >
      ☰
    </button>
  );
}

export default MenuButton;