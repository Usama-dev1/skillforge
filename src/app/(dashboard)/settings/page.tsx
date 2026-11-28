"use client";

import { useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { useUpdateProfile } from "@/features/progress/hooks/useProgress";
import { useUiStore, type Theme } from "@/store/uiStore";
import { Loader } from "@/components/feedback/Loader";

export default function SettingsPage() {
  const userQuery = useCurrentUser();
  const updateProfile = useUpdateProfile();
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  if (userQuery.isLoading) return <Loader label="Loading settings..." />;
  if (!userQuery.data) return null;

  function applyTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("lp-theme", nextTheme);
    updateProfile.mutate(
      { theme: nextTheme },
      { onSuccess: () => setSavedMsg(`Theme saved (${nextTheme}).`) },
    );
  }

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setSavedMsg(null);
    const nextName = name.trim() || userQuery.data!.name;
    updateProfile.mutate(
      {
        name: nextName,
        ...(newPassword ? { currentPassword, newPassword } : {}),
      },
      {
        onSuccess: () => {
          setSavedMsg("Profile settings updated.");
          setCurrentPassword("");
          setNewPassword("");
        },
      },
    );
  }

  return (
    <div className="fcc-container-narrow py-10 space-y-6">
      <h1 className="text-2xl font-black text-ink">Account Settings</h1>

      <form onSubmit={handleSave} className="fcc-card p-6 space-y-5">
        <div>
          <label htmlFor="display-name" className="block text-sm font-semibold text-ink">
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            defaultValue={userQuery.data.name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full max-w-md rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">Appearance</p>
          <div className="flex items-center gap-3">
            {(["light", "dark"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => applyTheme(mode)}
                className={`rounded border px-3 py-1.5 text-sm font-semibold capitalize ${
                  theme === mode
                    ? "border-link bg-surface-tertiary text-ink"
                    : "border-line text-ink-muted hover:bg-surface-tertiary hover:text-ink"
                }`}
              >
                {mode} Theme
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-line pt-4">
          <h2 className="text-sm font-bold text-ink">Change Password (Optional)</h2>
          <div className="grid gap-3 sm:grid-cols-2 max-w-md">
            <input
              type="password"
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
            <input
              type="password"
              placeholder="New password (8+ chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
          </div>
        </div>

        {savedMsg && <p className="text-sm font-semibold text-success">{savedMsg}</p>}
        {updateProfile.error && (
          <p className="text-sm font-semibold text-danger">{updateProfile.error.message}</p>
        )}

        <button
          type="submit"
          disabled={updateProfile.isPending}
          className="fcc-btn-primary px-5 py-2 text-sm font-bold"
        >
          {updateProfile.isPending ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
