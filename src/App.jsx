import { useState } from "react";
import Header from "./components/Header";
import MenuPanel from "./components/MenuPanel";
import Feed from "./components/Feed";
import { posts } from "./data/posts";

function App() {
  const [tab, setTab] = useState("following");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const search = query.trim().toLowerCase();
  const visiblePosts = posts.filter(
    (post) =>
      post.feed === tab &&
      `${post.author} ${post.text}`.toLowerCase().includes(search)
  );

  return (
    <>
      <Header
        query={query}
        onQueryChange={setQuery}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        onNewPost={() => {}}
        tab={tab}
        onTabChange={setTab}
      />
      {menuOpen && <MenuPanel />}
      <Feed posts={visiblePosts} />
    </>
  );
}

export default App;


