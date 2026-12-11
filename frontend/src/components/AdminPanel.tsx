import type { ReportItem, Solution, User } from "../types";

interface AdminPanelProps {
  users: User[];
  solutions: Solution[];
  reports: ReportItem[];
  onBack: () => void;
  onToggleBlockUser: (userId: string) => void;
  onRemoveSolution: (solId: string, reportId: string) => void;
  onDismissReport: (reportId: string) => void;
}

export function AdminPanel({
  users,
  solutions,
  reports,
  onBack,
  onToggleBlockUser,
  onRemoveSolution,
  onDismissReport
}: AdminPanelProps) {
  const memberUsers = users.filter((u) => u.role !== "Admin");

  return (
    <section className="view">
      <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>
        ← Back to Solutions
      </button>

      <div className="stack-md">
        <div className="card">
          <h2>Admin Moderation &amp; User Blocking</h2>
          <p className="muted">
            Monitor users with high false-solution rates or reports. Blocked users cannot log in, vote, or post.
          </p>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Solutions</th>
                  <th>False / &quot;Didn&apos;t Work&quot; Rate</th>
                  <th>Reports</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {memberUsers.map((u) => {
                  const userSols = solutions.filter((s) => s.authorId === u.id);
                  const totalVotes = userSols.reduce((a, s) => a + s.workedCount + s.notWorkedCount, 0);
                  const falseVotes = userSols.reduce((a, s) => a + s.notWorkedCount, 0);
                  const falseRate = totalVotes ? Math.round((falseVotes / totalVotes) * 100) : 0;

                  return (
                    <tr key={u.id}>
                      <td>
                        <strong>{u.name}</strong>
                        <br />
                        <span className="muted small">{u.email}</span>
                      </td>
                      <td>{userSols.length}</td>
                      <td>
                        <span className={`badge ${falseRate >= 50 ? "badge-danger" : "badge-success"}`}>
                          {falseRate}% Didn&apos;t Work
                        </span>
                      </td>
                      <td>{u.reportsCount}</td>
                      <td>
                        <span className={`badge ${u.blocked ? "badge-danger" : "badge-success"}`}>
                          {u.blocked ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td>
                        <button
                          className={`btn btn-sm ${u.blocked ? "btn-outline" : "btn-danger"}`}
                          onClick={() => onToggleBlockUser(u.id)}
                        >
                          {u.blocked ? "Unblock User" : "Block User"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>Reported Solutions Queue</h3>
          {reports.length === 0 ? (
            <p className="muted">No pending reports.</p>
          ) : (
            <div className="stack-sm">
              {reports.map((r) => {
                const sol = solutions.find((s) => s.id === r.solutionId);
                if (!sol) return null;
                return (
                  <div
                    key={r.id}
                    className="note-item"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      flexWrap: "wrap"
                    }}
                  >
                    <div>
                      <strong>{sol.title}</strong>
                      <div className="muted small">
                        Reason: {r.reason} · Reported by {r.reporter}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => onRemoveSolution(sol.id, r.id)}
                      >
                        Remove Solution
                      </button>
                      <button className="btn btn-sm btn-outline" onClick={() => onDismissReport(r.id)}>
                        Dismiss
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
