const TABS = [
  { id: "following", label: "Following" },
  { id: "community", label: "Community" },
];

function FeedTabs({ active, onChange }) {
  return (
    <div className="feed-tabs" role="tablist" aria-label="Feed">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={`feed-tabs__tab${active === tab.id ? " feed-tabs__tab--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FeedTabs;