"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import { photographerInfo } from "@/lib/mock-data";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    photographerName: photographerInfo.name,
    tagline: photographerInfo.tagline,
    bio: photographerInfo.bio,
    instagramUrl: photographerInfo.social.instagram,
    facebookUrl: photographerInfo.social.facebook,
    pinterestUrl: photographerInfo.social.pinterest,
    maintenanceMode: false,
  });

  const handleSave = async () => {
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        toast.success("Settings saved successfully");
      } else {
        toast.error("Failed to save settings");
      }
    } catch {
      toast.error("Failed to save settings");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-heading font-bold">Settings</h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-gold text-dark px-6 py-2 rounded-sm text-sm font-bold hover:bg-gold-light transition-colors"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

      <div className="max-w-3xl space-y-8">
        {/* General Settings */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-card border border-dark-border/30 rounded-sm p-6"
        >
          <h2 className="text-lg font-heading font-bold mb-6 flex items-center gap-2">
            <Globe size={18} className="text-gold" />
            General
          </h2>

          <div className="space-y-5">
            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Photographer Name
              </label>
              <input
                type="text"
                value={settings.photographerName}
                onChange={(e) =>
                  setSettings({ ...settings, photographerName: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) =>
                  setSettings({ ...settings, tagline: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Bio
              </label>
              <textarea
                rows={8}
                value={settings.bio}
                onChange={(e) =>
                  setSettings({ ...settings, bio: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>
        </motion.section>

        {/* Social Links */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-card border border-dark-border/30 rounded-sm p-6"
        >
          <h2 className="text-lg font-heading font-bold mb-6">Social Links</h2>

          <div className="space-y-5">
            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Instagram URL
              </label>
              <input
                type="url"
                value={settings.instagramUrl}
                onChange={(e) =>
                  setSettings({ ...settings, instagramUrl: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Facebook URL
              </label>
              <input
                type="url"
                value={settings.facebookUrl}
                onChange={(e) =>
                  setSettings({ ...settings, facebookUrl: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] text-muted uppercase tracking-wider block mb-2">
                Pinterest URL
              </label>
              <input
                type="url"
                value={settings.pinterestUrl}
                onChange={(e) =>
                  setSettings({ ...settings, pinterestUrl: e.target.value })
                }
                className="w-full bg-dark-lighter border border-dark-border/30 px-4 py-3 rounded-sm text-light text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>
          </div>
        </motion.section>

        {/* Danger Zone */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-card border border-red-500/20 rounded-sm p-6"
        >
          <h2 className="text-lg font-heading font-bold mb-6 flex items-center gap-2 text-red-400">
            <AlertTriangle size={18} />
            Danger Zone
          </h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-light font-bold">Maintenance Mode</p>
              <p className="text-xs text-muted mt-1">
                Enable to show a &quot;Coming Soon&quot; page to visitors
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  maintenanceMode: !settings.maintenanceMode,
                })
              }
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.maintenanceMode ? "bg-red-500" : "bg-dark-border"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  settings.maintenanceMode
                    ? "translate-x-6"
                    : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
