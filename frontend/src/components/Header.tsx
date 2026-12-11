import type { LanguageCode, User, ViewName } from "../types";

interface HeaderProps {
  currentUser: User;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  viewerLang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (view: ViewName) => void;
  onLogout: () => void;
}

export function Header({
  currentUser,
  searchQuery,
  onSearchChange,
  viewerLang,
  onLanguageChange,
  onNavigate,
  onLogout
}: HeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left" onClick={() => onNavigate("home")} style={{ cursor: "pointer" }}>
          <div className="brand-logo sm">FS</div>
          <span className="brand-name">FixShare</span>
        </div>

        <div className="search-wrap">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search issues (e.g. Wi-Fi, AC, tailoring, wooden door, fan)..."
          />
        </div>

        <div className="topbar-actions">
          <label className="lang-select-wrap" title="Translate solutions into your language">
            <span className="lang-icon">🌐</span>
            <select
              value={viewerLang}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
            >
              <option value="en">English (Original)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="es">Español (Spanish)</option>
            </select>
          </label>

          <button className="btn btn-primary btn-sm" onClick={() => onNavigate("post")}>
            + Share Solution
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => onNavigate("help")}>
            ? Help
          </button>
          {currentUser.role === "Admin" && (
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate("admin")}>
              Admin Panel
            </button>
          )}

          <div className="user-pill">
            <button className="btn-link" onClick={() => onNavigate("profile")} title="View My Profile">
              👤 {currentUser.name}
            </button>
            <span className="role-badge">{currentUser.role}</span>
            <button className="btn-link muted" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
