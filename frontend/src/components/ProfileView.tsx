import type { EmailNotification, Solution, User } from "../types";
import { getSuccessRate } from "../utils/validation";

interface ProfileViewProps {
  currentUser: User;
  solutions: Solution[];
  emails: EmailNotification[];
  onBack: () => void;
  onOpenSolution: (id: string) => void;
}

export function ProfileView({
  currentUser,
  solutions,
  emails,
  onBack,
  onOpenSolution
}: ProfileViewProps) {
  const mySolutions = solutions.filter((s) => s.authorId === currentUser.id);
  const totalWorked = mySolutions.reduce((acc, s) => acc + s.workedCount, 0);
  const totalVotes = mySolutions.reduce((acc, s) => acc + s.workedCount + s.notWorkedCount, 0);
  const avgRate = totalVotes ? Math.round((totalWorked / totalVotes) * 100) : 0;
  const myEmails = emails.filter((e) => e.recipientId === currentUser.id);

  return (
    <section className="view">
      <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>
        ← Back to Solutions
      </button>

      <div className="stack-md">
        <div className="card">
          <div className="detail-header">
            <div>
              <h2 style={{ margin: 0 }}>{currentUser.name}</h2>
              <p className="muted" style={{ margin: "4px 0 0" }}>
                {currentUser.email} · Joined {currentUser.joinedAt}
              </p>
            </div>
            <span className="badge badge-success">Status: Active</span>
          </div>

          <div className="stats-row" style={{ marginTop: 12, flexWrap: "wrap" }}>
            <div className="stat-box">
              <strong>{mySolutions.length}</strong>
              <span>Solutions Posted</span>
            </div>
            <div className="stat-box">
              <strong>{totalWorked}</strong>
              <span>&quot;Worked&quot; Votes Received</span>
            </div>
            <div className="stat-box">
              <strong>{avgRate}%</strong>
              <span>Avg Success Rate</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>My Shared Solutions ({mySolutions.length})</h3>
          {mySolutions.length === 0 ? (
            <p className="muted">
              You haven&apos;t shared any solutions yet. Click &quot;+ Share Solution&quot; to post your first fix!
            </p>
          ) : (
            <div className="stack-sm">
              {mySolutions.map((s) => (
                <div
                  key={s.id}
                  className="note-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    cursor: "pointer"
                  }}
                  onClick={() => onOpenSolution(s.id)}
                >
                  <div>
                    <strong>{s.title}</strong>
                    <div className="muted small">
                      {s.category} → {s.subcategory} · {s.createdAt}
                    </div>
                  </div>
                  <span className="badge badge-success">{getSuccessRate(s)}% Worked</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3>Email Notifications Sent to You ({myEmails.length})</h3>
          <p className="muted small">
            Whenever someone gives feedback on your answers, FixShare automatically sends an email to{" "}
            <strong>{currentUser.email}</strong>.
          </p>
          {myEmails.length === 0 ? (
            <p className="muted">No email notifications yet.</p>
          ) : (
            <div className="stack-sm">
              {myEmails.map((m) => (
                <div key={m.id} className="email-log-item">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <strong>✉ {m.subject}</strong>
                    <span className="muted small">{m.sentAt}</span>
                  </div>
                  <div className="muted" style={{ marginTop: 4 }}>
                    {m.body}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
