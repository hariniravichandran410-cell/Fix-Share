import { useEffect, useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { AuthGate } from "./components/AuthGate";
import { Header } from "./components/Header";
import { HelpGuide } from "./components/HelpGuide";
import { PostSolutionForm } from "./components/PostSolutionForm";
import { ProfileView } from "./components/ProfileView";
import { SolutionDetail } from "./components/SolutionDetail";
import { SolutionsFeed } from "./components/SolutionsFeed";
import {
  INITIAL_EMAILS,
  INITIAL_REPORTS,
  INITIAL_USERS
} from "./data/mockData";
import { createItem, deleteItem, fetchItems } from "./api";
import type { EmailNotification, LanguageCode, ReportItem, Solution, User, ViewName } from "./types";

export default function App() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [emails, setEmails] = useState<EmailNotification[]>(INITIAL_EMAILS);
  const [reports, setReports] = useState<ReportItem[]>(INITIAL_REPORTS);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewName>("home");
  const [activeSolutionId, setActiveSolutionId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewerLang, setViewerLang] = useState<LanguageCode>("en");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [sortBy, setSortBy] = useState<"success" | "votes" | "newest">("success");
  const [safetyAcceptedIds, setSafetyAcceptedIds] = useState<string[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    let active = true;
    fetchItems()
      .then((apiSolutions) => {
        if (!active) return;
        setSolutions(apiSolutions);
      })
      .catch(() => {
        if (!active) return;
        setSolutions([]);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleLogin(user: User) {
    setCurrentUser(user);
    setView("home");
    setToast(`Welcome back, ${user.name}!`);
  }

  function handleSignUp(name: string, email: string, password: string) {
    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
      role: "Member",
      blocked: false,
      reportsCount: 0,
      joinedAt: "2026-12-10"
    };
    setUsers((prev) => [...prev, newUser]);
    setEmails((prev) => [
      {
        id: `e${Date.now()}`,
        recipientId: newUser.id,
        recipientEmail: newUser.email,
        subject: "Welcome to FixShare!",
        body: `Hi ${newUser.name}, your account has been created. You will receive email alerts whenever someone leaves feedback on your solutions.`,
        sentAt: "Just now"
      },
      ...prev
    ]);
    setCurrentUser(newUser);
    setView("home");
    setToast(`Account created! Welcome email sent to ${newUser.email}.`);
  }

  function handleLogout() {
    setCurrentUser(null);
    setView("home");
    setActiveSolutionId(null);
  }

  function handleOpenSolution(id: string) {
    setActiveSolutionId(id);
    setView("detail");
  }

  function handleAcceptSafety(solId: string) {
    setSafetyAcceptedIds((prev) => (prev.includes(solId) ? prev : [...prev, solId]));
  }

  function handleVote(solId: string, didWork: boolean, note: string) {
    if (!currentUser) return;
    const targetSol = solutions.find((s) => s.id === solId);
    if (!targetSol) return;

    setSolutions((prev) =>
      prev.map((s) => {
        if (s.id !== solId) return s;
        const prevVote = s.userVotes[currentUser.id];
        let worked = s.workedCount;
        let notWorked = s.notWorkedCount;
        if (prevVote) {
          if (prevVote.didWork) worked--;
          else notWorked--;
        }
        if (didWork) worked++;
        else notWorked++;
        return {
          ...s,
          workedCount: worked,
          notWorkedCount: notWorked,
          userVotes: { ...s.userVotes, [currentUser.id]: { didWork, note } }
        };
      })
    );

    const author = users.find((u) => u.id === targetSol.authorId);
    if (author) {
      const verdict = didWork ? "Yes, this worked" : "No, didn't work";
      setEmails((prev) => [
        {
          id: `e${Date.now()}`,
          recipientId: author.id,
          recipientEmail: author.email,
          subject: `New feedback on your solution: ${targetSol.title}`,
          body: `${currentUser.name} voted "${verdict}"${note ? ` with note: "${note}"` : ""}.`,
          sentAt: "Just now"
        },
        ...prev
      ]);
      setToast(`Feedback saved! Email notification sent to ${author.email}.`);
    } else {
      setToast(didWork ? "Marked as Worked!" : "Marked as Didn't Work.");
    }
  }

  function handleReport(solId: string) {
    if (!currentUser) return;
    const sol = solutions.find((s) => s.id === solId);
    if (!sol) return;
    setReports((prev) => [
      ...prev,
      {
        id: `r${Date.now()}`,
        solutionId: solId,
        reason: "Reported as false or unsafe by user",
        reporter: currentUser.name
      }
    ]);
    setUsers((prev) =>
      prev.map((u) => (u.id === sol.authorId ? { ...u, reportsCount: u.reportsCount + 1 } : u))
    );
    setToast("Solution reported to Admin for review.");
  }

  async function handlePublishSolution(data: {
    category: string;
    subcategory: string;
    title: string;
    description: string;
    steps: string[];
    tags: string[];
  }) {
    if (!currentUser) return;
    try {
      const saved = await createItem({
        category: data.category,
        subcategory: data.subcategory,
        title: data.title,
        steps: data.steps,
        author: currentUser.name
      });
      const enriched: Solution = {
        ...saved,
        authorId: currentUser.id,
        description: data.description || saved.description,
        tags: data.tags.length > 0 ? data.tags : saved.tags
      };
      setSolutions((prev) => [enriched, ...prev]);
      setActiveSolutionId(enriched.id);
      setView("detail");
      setToast("Solution published & saved to database!");
    } catch {
      const newSol: Solution = {
        id: `s${Date.now()}`,
        category: data.category,
        subcategory: data.subcategory,
        authorId: currentUser.id,
        authorName: currentUser.name,
        createdAt: new Date().toISOString().slice(0, 10),
        title: data.title,
        description: data.description,
        steps: data.steps,
        tags: data.tags,
        workedCount: 0,
        notWorkedCount: 0,
        userVotes: {},
        translations: {}
      };
      setSolutions((prev) => [newSol, ...prev]);
      setActiveSolutionId(newSol.id);
      setView("detail");
      setToast("Solution published locally (backend offline).");
    }
  }

  function handleToggleBlockUser(userId: string) {
    const target = users.find((u) => u.id === userId);
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, blocked: !u.blocked } : u)));
    if (target) {
      setToast(!target.blocked ? `${target.name} has been blocked.` : `${target.name} has been unblocked.`);
    }
  }

  async function handleRemoveSolution(solId: string, reportId: string) {
    const numericId = Number(solId);
    if (Number.isInteger(numericId) && numericId > 0) {
      try {
        await deleteItem(numericId);
      } catch {
        // Ignore if already deleted or backend offline
      }
    }
    setSolutions((prev) => prev.filter((s) => s.id !== solId));
    setReports((prev) => prev.filter((r) => r.id !== reportId));
    setToast("False solution removed.");
  }

  function handleDismissReport(reportId: string) {
    setReports((prev) => prev.filter((r) => r.id !== reportId));
    setToast("Report dismissed.");
  }

  if (!currentUser) {
    return (
      <>
        <AuthGate users={users} onLogin={handleLogin} onSignUp={handleSignUp} />
        {toast && <div className="toast">{toast}</div>}
      </>
    );
  }

  const activeSolution = solutions.find((s) => s.id === activeSolutionId) ?? null;

  return (
    <div>
      <Header
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewerLang={viewerLang}
        onLanguageChange={(lang) => {
          setViewerLang(lang);
          setToast(`Viewer language changed to ${lang.toUpperCase()}`);
        }}
        onNavigate={(v) => setView(v)}
        onLogout={handleLogout}
      />

      <main className="container">
        {view === "home" && (
          <SolutionsFeed
            solutions={solutions}
            users={users}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedSubcategory={selectedSubcategory}
            sortBy={sortBy}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setSelectedSubcategory("All");
            }}
            onSelectSubcategory={setSelectedSubcategory}
            onSortChange={setSortBy}
            onOpenSolution={handleOpenSolution}
          />
        )}

        {view === "detail" && activeSolution && (
          <SolutionDetail
            solution={activeSolution}
            currentUser={currentUser}
            users={users}
            viewerLang={viewerLang}
            safetyAccepted={safetyAcceptedIds.includes(activeSolution.id)}
            onBack={() => setView("home")}
            onLanguageChange={setViewerLang}
            onAcceptSafety={handleAcceptSafety}
            onVote={handleVote}
            onReport={handleReport}
          />
        )}

        {view === "post" && (
          <PostSolutionForm
            onBack={() => setView("home")}
            onPublish={handlePublishSolution}
            onNotify={setToast}
          />
        )}

        {view === "help" && <HelpGuide onBack={() => setView("home")} />}

        {view === "profile" && (
          <ProfileView
            currentUser={currentUser}
            solutions={solutions}
            emails={emails}
            onBack={() => setView("home")}
            onOpenSolution={handleOpenSolution}
          />
        )}

        {view === "admin" && currentUser.role === "Admin" && (
          <AdminPanel
            users={users}
            solutions={solutions}
            reports={reports}
            onBack={() => setView("home")}
            onToggleBlockUser={handleToggleBlockUser}
            onRemoveSolution={handleRemoveSolution}
            onDismissReport={handleDismissReport}
          />
        )}
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
