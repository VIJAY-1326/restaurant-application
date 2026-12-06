import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, KeyRound, LogOut, Save, Shield } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";

function AdminProfile() {
  const navigate = useNavigate();
  const { adminProfile, updateAdminProfile, logoutAdmin, showToast } = useAdmin();

  const [profileForm, setProfileForm] = useState({
    name: adminProfile.name,
    email: adminProfile.email,
    phone: adminProfile.phone,
    role: adminProfile.role,
    avatar: adminProfile.avatar,
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfileForm((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.email.trim()) return;
    updateAdminProfile(profileForm);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPasswordError("");
    if (
      !passwordForm.currentPassword ||
      !passwordForm.newPassword ||
      !passwordForm.confirmPassword
    ) {
      setPasswordError("All password fields are required.");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    showToast("Password updated (demo mode)");
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Profile"
        subtitle="Manage your administrator identity, contact details, and security credentials."
        actions={
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <LogOut size={14} />
            Logout
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Summary Card */}
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 text-center shadow-xs lg:col-span-4">
          <img
            src={profileForm.avatar}
            alt={profileForm.name}
            className="mx-auto h-24 w-24 rounded-full border-4 border-[#d4af63]/35 object-cover"
          />
          <h2 className="admin-serif mt-4 text-xl font-medium">{profileForm.name}</h2>
          <p className="text-xs text-[var(--admin-text-muted)]">
            {profileForm.email}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4af63]/30 bg-[#d4af63]/10 px-3 py-1 text-xs font-semibold text-[#d4af63]">
            <Shield size={13} />
            {profileForm.role}
          </span>

          <label className="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-2 text-xs font-semibold hover:bg-[var(--admin-border)]/40">
            <ImagePlus size={14} />
            <span>Change Profile Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Forms */}
        <div className="space-y-6 lg:col-span-8">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs"
          >
            <h3 className="mb-4 text-base font-semibold">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Role
                </label>
                <input
                  type="text"
                  value={profileForm.role}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, role: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                <Save size={14} />
                Update Profile
              </button>
            </div>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs"
          >
            <div className="mb-4 flex items-center gap-2">
              <KeyRound size={17} className="text-[#d4af63]" />
              <h3 className="admin-serif text-lg font-medium">Change Password</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {passwordError && (
              <p className="mt-2 text-xs text-rose-600">{passwordError}</p>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-2.5 text-xs font-semibold hover:bg-[var(--admin-border)]/40"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
