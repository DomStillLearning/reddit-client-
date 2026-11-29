const ITEMS = ["Home", "Saved posts", "Settings"];

function MenuPanel() {
  return (
    <nav className="menu-panel" aria-label="Main menu">
      <ul>
        {ITEMS.map((item) => (
          <li key={item}>
            <button type="button">{item}</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MenuPanel;