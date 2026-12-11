import { CATEGORIES, SAFETY_CATEGORIES } from "../data/mockData";
import type { Solution, User } from "../types";
import { getSuccessRate } from "../utils/validation";

interface SolutionsFeedProps {
  solutions: Solution[];
  users: User[];
  searchQuery: string;
  selectedCategory: string;
  selectedSubcategory: string;
  sortBy: "success" | "votes" | "newest";
  onSelectCategory: (cat: string) => void;
  onSelectSubcategory: (sub: string) => void;
  onSortChange: (sort: "success" | "votes" | "newest") => void;
  onOpenSolution: (id: string) => void;
}

export function SolutionsFeed({
  solutions,
  users,
  searchQuery,
  selectedCategory,
  selectedSubcategory,
  sortBy,
  onSelectCategory,
  onSelectSubcategory,
  onSortChange,
  onOpenSolution
}: SolutionsFeedProps) {
  const q = searchQuery.trim().toLowerCase();

  const visible = solutions
    .filter((s) => {
      const author = users.find((u) => u.id === s.authorId);
      if (author && author.blocked) return false;
      if (selectedCategory !== "All" && s.category !== selectedCategory) return false;
      if (selectedSubcategory !== "All" && s.subcategory !== selectedSubcategory) return false;
      if (q) {
        const hay = `${s.title} ${s.description} ${s.tags.join(" ")} ${s.category} ${s.subcategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "success") return getSuccessRate(b) - getSuccessRate(a);
      if (sortBy === "votes") return b.workedCount + b.notWorkedCount - (a.workedCount + a.notWorkedCount);
      return b.createdAt.localeCompare(a.createdAt);
    });

  const avgWorked = visible.length
    ? Math.round(visible.reduce((acc, s) => acc + getSuccessRate(s), 0) / visible.length)
    : 0;

  const allCategories = ["All", ...Object.keys(CATEGORIES)];
  const subcategories = selectedCategory === "All" ? [] : ["All", ...CATEGORIES[selectedCategory]];

  return (
    <section className="view">
      <div className="hero-strip">
        <div>
          <h2>Find &amp; Share Real Problem-Solving Methods</h2>
          <p className="muted">
            Every solution is written in English, verified by community votes, and translatable into your language.
          </p>
        </div>
        <div className="stats-row">
          <div className="stat-box">
            <strong>{visible.length}</strong>
            <span>Solutions</span>
          </div>
          <div className="stat-box">
            <strong>{avgWorked}%</strong>
            <span>Avg Worked</span>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="category-pills">
          {allCategories.map((c) => (
            <button
              key={c}
              className={`pill ${selectedCategory === c ? "active" : ""}`}
              onClick={() => onSelectCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {subcategories.length > 0 && (
          <div className="subcategory-pills">
            {subcategories.map((s) => (
              <button
                key={s}
                className={`pill sub ${selectedSubcategory === s ? "active" : ""}`}
                onClick={() => onSelectSubcategory(s)}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="sort-row">
          <span className="muted">Showing {visible.length} solution(s)</span>
          <select value={sortBy} onChange={(e) => onSortChange(e.target.value as "success" | "votes" | "newest")}>
            <option value="success">Sort: Highest Success Rate</option>
            <option value="votes">Sort: Most Voted</option>
            <option value="newest">Sort: Newest</option>
          </select>
        </div>
      </div>

      <div className="solutions-grid">
        {visible.length === 0 ? (
          <div className="card">
            <p className="muted">No matching solutions found. Try clearing filters or share your own fix!</p>
          </div>
        ) : (
          visible.map((s) => {
            const rate = getSuccessRate(s);
            const total = s.workedCount + s.notWorkedCount;
            const isSafety = SAFETY_CATEGORIES.includes(s.category);
            const rateClass = rate >= 70 ? "badge-success" : "badge-danger";

            return (
              <div key={s.id} className="card solution-card" onClick={() => onOpenSolution(s.id)}>
                <div>
                  <div className="card-badges">
                    <span className="badge">
                      {s.category} → {s.subcategory}
                    </span>
                    {isSafety && <span className="badge badge-safety">⚠ Safety Notice</span>}
                  </div>
                  <h3 style={{ marginTop: 10 }}>{s.title}</h3>
                  <p style={{ marginTop: 6 }}>
                    {s.description.slice(0, 110)}
                    {s.description.length > 110 ? "..." : ""}
                  </p>
                </div>
                <div className="card-footer">
                  <span className={`badge ${rateClass}`}>
                    {total > 0 ? `${rate}% Worked (${s.workedCount}/${total})` : "New"}
                  </span>
                  <span className="muted">by {s.authorName}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
