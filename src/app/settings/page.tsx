"use client";

import { useEffect, useState } from "react";

import { useTheme } from "@/components/ThemeProvider";
import { getInitials } from "@/lib/utils";
import { SettingsPayload } from "@/types";

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsPayload | null>(null);
  const [memberInput, setMemberInput] = useState("");
  const { isDark, toggleTheme } = useTheme();

  const loadSettings = async () => {
    const response = await fetch("/api/settings");
    setSettings(await response.json());
  };

  useEffect(() => {
    void loadSettings();
  }, []);

  const inputCls = "border-2 border-ink bg-canvas px-4 py-3 text-sm font-bold text-ink outline-none transition-all placeholder:text-ink/30 focus:shadow-neo-sm focus:border-neo-yellow focus:translate-x-[-1px] focus:translate-y-[-1px]";

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="border-2 border-ink bg-raised p-6 shadow-neo-md">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neo-yellow">Settings</p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-ink md:text-4xl">Tune the app to your crew.</h1>
        <p className="mt-2 max-w-2xl text-sm font-bold text-ink/70">
          Manage your default members, pick your profile identity, and reset the demo state when you want a fresh slate.
        </p>
      </section>

      {/* Grid wrapper */}
      <section className="grid gap-6 xl:grid-cols-3">
        
        {/* Profile Card */}
        <article className="border-2 border-ink bg-raised p-6 shadow-neo-md">
          <h2 className="text-xl font-black uppercase tracking-tight text-ink">Profile</h2>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center border-2 border-ink bg-neo-yellow text-2xl font-black text-ink-on-brand shadow-neo-sm">
              {getInitials(settings?.profileName ?? "User")}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/50">
                Current profile
              </p>
              <p className="mt-1 text-2xl font-black uppercase tracking-tight text-ink">
                {settings?.profileName ?? "..."}
              </p>
            </div>
          </div>
          
          <div className="mt-6">
            <label htmlFor="profile-name" className="mb-1.5 block text-[10px] font-black uppercase tracking-widest text-ink">
              Switch Identity
            </label>
            <select
              id="profile-name"
              value={settings?.profileName ?? ""}
              onChange={async (e) => {
                await fetch("/api/settings", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "profile-name", value: e.target.value }),
                });
                await loadSettings();
              }}
              className={`${inputCls} w-full`}
            >
              {settings?.members.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="mt-4 border-2 border-ink bg-canvas p-4 shadow-neo-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/50">Currency</p>
            <p className="mt-1 text-base font-black uppercase text-ink">₹ Indian Rupee</p>
          </div>
        </article>

        {/* Members Management */}
        <article className="border-2 border-ink bg-raised p-6 shadow-neo-md xl:col-span-2">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-ink">Members & Friends</h2>
              <p className="mt-1 text-sm font-bold text-ink/70">
                Keep your default group current so forms stay fast.
              </p>
            </div>
            <div className="flex w-full gap-2 md:w-auto">
              <input
                value={memberInput}
                onChange={(e) => setMemberInput(e.target.value)}
                placeholder="Add new member"
                className={`${inputCls} min-w-0 flex-1`}
              />
              <button
                type="button"
                onClick={async () => {
                  if (!memberInput.trim()) return;
                  await fetch("/api/settings", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ action: "add-member", value: memberInput.trim() }),
                  });
                  setMemberInput("");
                  await loadSettings();
                }}
                className="border-2 border-ink bg-neo-yellow px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-ink-on-brand shadow-neo-sm transition-transform active:translate-y-0.5 active:shadow-none"
              >
                Add
              </button>
            </div>
          </div>
          
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {settings?.members.map((member) => (
              <div key={member} className="flex items-center justify-between border-2 border-ink bg-canvas p-3 pl-4 shadow-neo-sm transition-colors hover:bg-raised">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-neo-sage text-xs font-black text-ink-on-brand shadow-neo-sm">
                    {getInitials(member)}
                  </div>
                  <p className="text-sm font-black uppercase text-ink">{member}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch("/api/settings", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ action: "remove-member", value: member }),
                    });
                    await loadSettings();
                  }}
                  className="flex h-8 w-8 items-center justify-center border-2 border-transparent text-ink/50 hover:border-ink hover:bg-danger hover:text-white hover:shadow-neo-sm transition-all"
                  aria-label={`Remove ${member}`}
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* System Settings */}
      <section className="grid gap-6 md:grid-cols-2">
        <article className="border-2 border-ink bg-raised p-6 shadow-neo-md">
          <h2 className="text-xl font-black uppercase tracking-tight text-ink">Application Theme</h2>
          <p className="mt-1 text-sm font-bold text-ink/70">
            Toggle between the light and dark palettes tailored to SplitSmart AI.
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            className="mt-5 flex w-full items-center justify-center gap-2 border-2 border-ink bg-canvas px-6 py-3.5 text-sm font-black uppercase text-ink shadow-neo-sm transition-colors hover:bg-neo-yellow hover:text-ink-on-brand"
          >
            <span className="material-symbols-outlined text-lg">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
            Switch to {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </article>

        <article className="border-2 border-ink bg-raised p-6 shadow-neo-md">
          <h2 className="text-xl font-black uppercase tracking-tight text-danger">Danger Zone</h2>
          <p className="mt-1 text-sm font-bold text-ink/70">
            Clear out all data, mock expenses, groups, and logs. This is irreversible.
          </p>
          <button
            type="button"
            onClick={async () => {
              const confirmed = window.confirm("Are you sure? This will delete all ledgers and reset to default demo data.");
              if (!confirmed) return;
              await fetch("/api/reset", { method: "POST" });
              await loadSettings();
            }}
            className="mt-5 w-full border-2 border-ink bg-danger px-6 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-neo-sm transition-all active:translate-y-0.5 active:shadow-none"
          >
            Purge All Data
          </button>
        </article>
      </section>
    </div>
  );
}
