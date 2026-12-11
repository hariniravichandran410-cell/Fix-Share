import { useState } from "react";
import { SAFETY_CATEGORIES } from "../data/mockData";
import type { LanguageCode, Solution, User } from "../types";
import { getSuccessRate } from "../utils/validation";

interface SolutionDetailProps {
  solution: Solution;
  currentUser: User;
  users: User[];
  viewerLang: LanguageCode;
  safetyAccepted: boolean;
  onBack: () => void;
  onLanguageChange: (lang: LanguageCode) => void;
  onAcceptSafety: (solId: string) => void;
  onVote: (solId: string, didWork: boolean, note: string) => void;
  onReport: (solId: string) => void;
}

export function SolutionDetail({
  solution,
  currentUser,
  users,
  viewerLang,
  safetyAccepted,
  onBack,
  onLanguageChange,
  onAcceptSafety,
  onVote,
  onReport
}: SolutionDetailProps) {
  const myVote = solution.userVotes[currentUser.id];
  const [noteInput, setNoteInput] = useState(myVote?.note ?? "");

  const translated =
    viewerLang !== "en" && solution.translations[viewerLang]
      ? { ...solution.translations[viewerLang]!, isTranslated: true }
      : viewerLang === "en"
        ? { title: solution.title, description: solution.description, steps: solution.steps, isTranslated: false }
        : {
            title: `[${viewerLang.toUpperCase()} Auto] ${solution.title}`,
            description: `[${viewerLang.toUpperCase()} Auto] ${solution.description}`,
            steps: solution.steps.map((st) => `[${viewerLang.toUpperCase()} Auto] ${st}`),
            isTranslated: true
          };

  const total = solution.workedCount + solution.notWorkedCount;
  const rate = getSuccessRate(solution);
  const requiresSafety = SAFETY_CATEGORIES.includes(solution.category);
  const canViewSteps = !requiresSafety || safetyAccepted;

  const notesList = Object.entries(solution.userVotes).filter(([, v]) => v.note);

  return (
    <section className="view">
      <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>
        ← Back to Solutions
      </button>

      <div className="card">
        <div className="detail-header">
          <div>
            <div className="card-badges">
              <span className="badge">
                {solution.category} → {solution.subcategory}
              </span>
              <span className={`badge ${rate >= 70 ? "badge-success" : "badge-danger"}`}>
                {total > 0 ? `${rate}% Worked (${solution.workedCount} of ${total})` : "Needs Verification"}
              </span>
            </div>
            <h2 style={{ margin: "10px 0 4px" }}>{translated.title}</h2>
            <span className="muted small">
              Posted in English by <strong>{solution.authorName}</strong> on {solution.createdAt}
            </span>
          </div>
          <button
            className="btn btn-outline btn-sm btn-danger-outline"
            onClick={() => onReport(solution.id)}
          >
            ⚑ Report False / Unsafe
          </button>
        </div>

        <div className="translate-bar">
          <div>
            <strong>Language:</strong> {translated.isTranslated ? "Translated from English" : "Original English"}
          </div>
          <div className="draft-controls">
            <select
              value={viewerLang}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
            >
              <option value="en">English (Original)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="es">Español (Spanish)</option>
            </select>
            {viewerLang !== "en" && (
              <button className="btn btn-outline btn-sm" onClick={() => onLanguageChange("en")}>
                View Original English
              </button>
            )}
          </div>
        </div>

        {requiresSafety && (
          <div className="safety-box">
            <strong>⚠ Safety &amp; Liability Disclaimer:</strong> Always unplug power / turn off the main breaker
            before inspecting appliances, electrical products, or tailoring machines. High-voltage or mechanical
            repairs should be handled by certified technicians. FixShare and contributors are not liable for injury
            or hardware damage.
            {!canViewSteps ? (
              <div style={{ marginTop: 10 }}>
                <button className="btn btn-primary btn-sm" onClick={() => onAcceptSafety(solution.id)}>
                  I Understand — Show Repair Steps
                </button>
              </div>
            ) : (
              <div className="small" style={{ marginTop: 6 }}>
                ✔ Safety disclaimer acknowledged
              </div>
            )}
          </div>
        )}

        <p>{translated.description}</p>

        {canViewSteps ? (
          <>
            <h3 style={{ marginTop: 18 }}>Step-by-Step Solution</h3>
            <div className="steps-list">
              {translated.steps.map((step, idx) => (
                <div key={idx} className="step-item">
                  <div className="step-num">{idx + 1}</div>
                  <div>{step}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="muted">
            <em>Steps are hidden until you acknowledge the safety disclaimer above.</em>
          </p>
        )}

        <div className="vote-box">
          <strong>Did this solution work for you?</strong>
          <p className="muted small" style={{ margin: "2px 0 8px" }}>
            Your feedback helps other users and sends an email notification to the author.
          </p>
          <div className="vote-buttons">
            <button
              className={`btn ${myVote?.didWork === true ? "btn-success" : "btn-outline"} btn-sm`}
              onClick={() => onVote(solution.id, true, noteInput.trim())}
            >
              👍 Yes, this worked ({solution.workedCount})
            </button>
            <button
              className={`btn ${myVote?.didWork === false ? "btn-danger" : "btn-outline"} btn-sm`}
              onClick={() => onVote(solution.id, false, noteInput.trim())}
            >
              👎 No, didn&apos;t work ({solution.notWorkedCount})
            </button>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Optional note (e.g. Worked on Windows 11, or failed on v2.0)"
              style={{
                flex: 1,
                padding: "7px 10px",
                border: "1px solid var(--border)",
                borderRadius: 8
              }}
            />
          </div>

          {notesList.length > 0 && (
            <div className="notes-list">
              {notesList.map(([uid, v]) => {
                const u = users.find((x) => x.id === uid);
                return (
                  <div key={uid} className="note-item">
                    <strong>{v.didWork ? "✅ Worked" : "❌ Didn't work"}</strong> — {v.note}{" "}
                    <span className="muted small">({u ? u.name : "User"})</span>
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
