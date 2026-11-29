import MenuButton from "./MenuButton";
import SearchBar from "./SearchBar";
import NewPostButton from "./NewPostButton";
import FeedTabs from "./FeedTabs";

function Header({
  query,
  onQueryChange,
  menuOpen,
  onToggleMenu,
  onNewPost,
  tab,
  onTabChange,
}) {
  return (
    <div className="header">
      <div className="header__bar">
        <MenuButton open={menuOpen} onClick={onToggleMenu} />
        <SearchBar value={query} onChange={onQueryChange} />
        <NewPostButton onClick={onNewPost} />
      </div>
      <FeedTabs active={tab} onChange={onTabChange} />
    </div>
  );
}

export default Header;