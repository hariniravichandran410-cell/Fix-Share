import { useState, type FormEvent } from "react";
import type { User } from "../types";
import { checkStrongPassword, isStrongPassword, isValidEmail } from "../utils/validation";

interface AuthGateProps {
  users: User[];
  onLogin: (user: User) => void;
  onSignUp: (name: string, email: string, password: string) => void;
}

export function AuthGate({ users, onLogin, onSignUp }: AuthGateProps) {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [loginEmail, setLoginEmail] = useState("arun@fixshare.io");
  const [loginPassword, setLoginPassword] = useState("Demo@1234");
  const [loginError, setLoginError] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupError, setSignupError] = useState("");

  const pwRules = checkStrongPassword(signupPassword);

  function attemptSignIn(email: string, password: string) {
    const cleanEmail = email.trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      setLoginError("Please enter a valid email address.");
      return;
    }
    if (!password || password.length < 8) {
      setLoginError("Password must be at least 8 characters.");
      return;
    }
    const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      setLoginError("No account found for that email. Use 'First-Time Sign Up' to create an account.");
      return;
    }
    if (found.password !== password) {
      setLoginError("Incorrect password. Please try again.");
      return;
    }
    if (found.blocked) {
      setLoginError(
        "Your account has been blocked by an administrator for repeatedly submitting false or unsafe solutions."
      );
      return;
    }
    setLoginError("");
    onLogin(found);
  }

  function handleSignInSubmit(e: FormEvent) {
    e.preventDefault();
    attemptSignIn(loginEmail, loginPassword);
  }

  function handleQuickLogin(email: string) {
    setTab("signin");
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    const pw = u ? u.password : "Demo@1234";
    setLoginEmail(email);
    setLoginPassword(pw);
    attemptSignIn(email, pw);
  }

  function handleSignUpSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = signupName.trim();
    const cleanEmail = signupEmail.trim().toLowerCase();

    if (cleanName.length < 2) {
      setSignupError("Please enter your full name.");
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setSignupError("Please enter a valid email address (e.g., name@domain.com).");
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setSignupError("An account with this email already exists. Please Sign In instead.");
      return;
    }
    if (!isStrongPassword(signupPassword)) {
      setSignupError("Please create a strong password meeting all 5 rules below.");
      return;
    }

    setSignupError("");
    onSignUp(cleanName, cleanEmail, signupPassword);
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="brand-row">
          <div className="brand-logo">FS</div>
          <div>
            <h1>FixShare</h1>
            <p className="muted">Verified community solutions in your language</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${tab === "signin" ? "active" : ""}`}
            onClick={() => {
              setTab("signin");
              setLoginError("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab ${tab === "signup" ? "active" : ""}`}
            onClick={() => {
              setTab("signup");
              setSignupError("");
            }}
          >
            First-Time Sign Up
          </button>
        </div>

        {tab === "signin" ? (
          <form onSubmit={handleSignInSubmit} className="stack-sm">
            <div className="info-banner">
              <strong>Login Required:</strong> Sign in with a valid email &amp; password to access FixShare.
            </div>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>
            {loginError && <div className="alert-error">{loginError}</div>}
            <button type="submit" className="btn btn-primary btn-full">
              Sign In
            </button>

            <div className="divider">
              <span>Quick Demo Accounts</span>
            </div>
            <div className="demo-accounts">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => handleQuickLogin("arun@fixshare.io")}
              >
                User (Arun)
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => handleQuickLogin("admin@fixshare.io")}
              >
                Admin
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm btn-danger-outline"
                onClick={() => handleQuickLogin("spammer@fixshare.io")}
              >
                Blocked User
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignUpSubmit} className="stack-sm">
            <div className="info-banner">
              <strong>Welcome!</strong> First time here? Sign up with a valid email and create a strong password.
            </div>
            <label className="field">
              <span>Full Name *</span>
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="e.g. Karthik Raja"
                required
              />
            </label>
            <label className="field">
              <span>Email Address *</span>
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />
            </label>
            <label className="field">
              <span>Create Strong Password *</span>
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="Min 8 chars, A-Z, a-z, 0-9, symbol"
                required
              />
            </label>
            <ul className="pw-rules">
              <li className={pwRules.len ? "valid" : ""}>At least 8 characters</li>
              <li className={pwRules.upper ? "valid" : ""}>At least 1 uppercase letter (A-Z)</li>
              <li className={pwRules.lower ? "valid" : ""}>At least 1 lowercase letter (a-z)</li>
              <li className={pwRules.num ? "valid" : ""}>At least 1 number (0-9)</li>
              <li className={pwRules.sym ? "valid" : ""}>At least 1 special character (!@#$%^&amp;*)</li>
            </ul>
            {signupError && <div className="alert-error">{signupError}</div>}
            <button type="submit" className="btn btn-primary btn-full">
              Create Account &amp; Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
