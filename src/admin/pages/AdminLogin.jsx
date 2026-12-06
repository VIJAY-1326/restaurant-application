import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UtensilsCrossed,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import Modal from "../components/Modal";

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAdminAuthenticated, loginAdmin } = useAdmin();

  const [email, setEmail] = useState("admin@restaura.com");
  const [password, setPassword] = useState("Restaura@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetNotice, setResetNotice] = useState("");

  if (isAdminAuthenticated) {
    const dest = location.state?.from || "/admin/dashboard";
    return <Navigate to={dest} replace />;
  }

  const validate = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    loginAdmin({ email: email.trim(), rememberMe });
    const dest = location.state?.from || "/admin/dashboard";
    navigate(dest, { replace: true });
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetNotice("Please enter a valid admin email address.");
      return;
    }
    setResetNotice(
      `Mock reset link prepared for ${resetEmail.trim()}. Real JWT recovery will be wired in the backend phase.`
    );
  };

  return (
    <div className="admin-theme-root admin-dark flex min-h-screen w-full items-center justify-center px-5 py-10">
      {/* Matching Login.css Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid w-full max-w-[1050px] overflow-hidden rounded-[18px] border border-[var(--admin-border)] bg-[#0d0d0d] shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:grid-cols-[0.92fr_1.08fr]"
      >
        {/* Left Brand Panel matching Login.css */}
        <div
          className="relative flex min-h-[320px] flex-col justify-center overflow-hidden p-10 sm:p-14"
          style={{
            background: "linear-gradient(145deg, #171209, #0b0b0b)",
          }}
        >
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full border border-[#d4af63]/15" />

          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#d4af63] text-[#080808]">
            <UtensilsCrossed size={26} />
          </div>

          <span className="text-[10px] font-bold uppercase tracking-[0.36em] text-[#d4af63]">
            MANAGEMENT CONSOLE
          </span>

          <h1 className="admin-serif mt-3 text-4xl font-medium tracking-wider text-[#f5f1e8] sm:text-5xl">
            RESTAURA
          </h1>

          <p className="admin-serif mt-4 text-lg italic leading-relaxed text-[#888]">
            &ldquo;Precision hospitality, orchestrated from one calm obsidian
            workspace.&rdquo;
          </p>

          <div className="mt-7 h-px w-11 bg-[#d4af63]" />

          <small className="mt-3 text-[10px] tracking-[0.12em] text-[#777]">
            EST. 2026 · HYDERABAD, INDIA · ADMIN SUITE
          </small>
        </div>

        {/* Right Form Panel */}
        <div className="bg-[var(--admin-card)] p-8 sm:p-12 lg:p-14">
          <div className="mb-6">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--admin-text-muted)]">
              ADMINISTRATOR ACCESS
            </span>
            <h2 className="admin-serif mt-2 text-3xl font-medium text-[var(--admin-text)]">
              Welcome <em className="text-[#d4af63]">Back</em>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--admin-text-muted)]">
              Sign in to manage orders, menu collections, inventory, and analytics.
            </p>
          </div>

          <div className="mb-6 rounded-xl border border-[#d4af63]/30 bg-[#d4af63]/10 px-3.5 py-2.5 text-xs text-[var(--admin-text)]">
            <span className="font-semibold text-[#d4af63]">Mock Admin Login:</span>{" "}
            Frontend demo authentication is active. Real JWT auth will connect in
            the backend phase.
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs text-[var(--admin-text-muted)]"
              >
                Admin Email
              </label>
              <div className="relative flex items-center">
                <Mail
                  size={15}
                  className="pointer-events-none absolute left-3.5 text-[var(--admin-text-muted)]"
                />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  placeholder="admin@restaura.com"
                  className="w-full rounded-[9px] border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] py-3 pl-10 pr-3.5 text-sm text-[var(--admin-text)] focus:border-[#d4af63]/60"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs text-[var(--admin-text-muted)]"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock
                  size={15}
                  className="pointer-events-none absolute left-3.5 text-[var(--admin-text-muted)]"
                />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, password: "" }));
                  }}
                  placeholder="Enter password"
                  className="w-full rounded-[9px] border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] py-3 pl-10 pr-10 text-sm text-[var(--admin-text)] focus:border-[#d4af63]/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 text-[var(--admin-text-muted)] hover:text-[#d4af63]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-400">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--admin-text-muted)]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[var(--admin-border)] accent-[#d4af63]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setResetNotice("");
                  setForgotOpen(true);
                }}
                className="text-xs font-semibold text-[#d4af63] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="admin-primary-btn flex w-full items-center justify-center gap-2 rounded-[9px] px-5 py-3 text-xs font-bold uppercase tracking-wider"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight size={15} />
            </button>

            <div className="pt-2 text-center">
              <Link
                to="/"
                className="text-xs text-[var(--admin-text-muted)] hover:text-[#d4af63]"
              >
                ← Return to Customer Website
              </Link>
            </div>
          </form>
        </div>
      </motion.div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Admin Password"
        subtitle="Mock recovery preview — no email is dispatched."
        size="sm"
      >
        <form onSubmit={handleResetSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="reset-email"
              className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]"
            >
              Registered Admin Email
            </label>
            <input
              id="reset-email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="admin@restaura.com"
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
            />
          </div>

          {resetNotice && (
            <p className="rounded-xl border border-[#d4af63]/30 bg-[#d4af63]/10 p-3 text-xs text-[var(--admin-text)]">
              {resetNotice}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold"
            >
              Close
            </button>
            <button
              type="submit"
              className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Send Recovery Link
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default AdminLogin;
