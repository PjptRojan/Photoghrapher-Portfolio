"use client";

import { motion } from "framer-motion";
import {
  Camera,
  MessageSquare,
  FolderOpen,
  Eye,
  Star,
  Clock,
} from "lucide-react";
import { mockPhotos } from "@/lib/mock-data";

export default function AdminDashboard() {
  const totalPhotos = mockPhotos.length;
  const featuredPhotos = mockPhotos.filter((p) => p.isFeatured).length;
  const categories = [...new Set(mockPhotos.map((p) => p.category))].length;

  const stats = [
    {
      label: "Total Photos",
      value: totalPhotos,
      icon: Camera,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: "Featured",
      value: featuredPhotos,
      icon: Star,
      color: "text-gold",
      bg: "bg-gold/10",
    },
    {
      label: "Categories",
      value: categories,
      icon: FolderOpen,
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
    {
      label: "Inquiries",
      value: 12,
      icon: MessageSquare,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-dark-border/30 p-6 rounded-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted uppercase tracking-wider">
                  {stat.label}
                </span>
                <div
                  className={`w-10 h-10 ${stat.bg} rounded-sm flex items-center justify-center`}
                >
                  <Icon size={18} className={stat.color} />
                </div>
              </div>
              <p className="text-3xl font-heading font-bold text-light">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-dark-card border border-dark-border/30 rounded-sm p-6">
        <h2 className="text-lg font-heading font-bold mb-6 flex items-center gap-2">
          <Clock size={18} className="text-gold" />
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[
            {
              text: "New inquiry from Sarah Johnson",
              time: "2 hours ago",
              type: "inquiry",
            },
            {
              text: "5 new photos synced from Google Drive",
              time: "4 hours ago",
              type: "sync",
            },
            {
              text: "Photo 'Sunset Wedding' marked as featured",
              time: "1 day ago",
              type: "update",
            },
            {
              text: "New inquiry from Michael Chen",
              time: "2 days ago",
              type: "inquiry",
            },
          ].map((activity, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-3 border-b border-dark-border/20 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    activity.type === "inquiry"
                      ? "bg-purple-400"
                      : activity.type === "sync"
                        ? "bg-green-400"
                        : "bg-gold"
                  }`}
                />
                <span className="text-sm text-light">{activity.text}</span>
              </div>
              <span className="text-xs text-muted">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button className="bg-dark-card border border-dark-border/30 p-4 rounded-sm text-left hover:border-gold/30 transition-colors">
          <Eye size={20} className="text-gold mb-2" />
          <p className="text-sm font-bold text-light">View Site</p>
          <p className="text-xs text-muted mt-1">Open the public portfolio</p>
        </button>
        <button className="bg-dark-card border border-dark-border/30 p-4 rounded-sm text-left hover:border-gold/30 transition-colors">
          <Camera size={20} className="text-gold mb-2" />
          <p className="text-sm font-bold text-light">Sync Photos</p>
          <p className="text-xs text-muted mt-1">
            Refresh from Google Drive
          </p>
        </button>
        <button className="bg-dark-card border border-dark-border/30 p-4 rounded-sm text-left hover:border-gold/30 transition-colors">
          <MessageSquare size={20} className="text-gold mb-2" />
          <p className="text-sm font-bold text-light">View Inquiries</p>
          <p className="text-xs text-muted mt-1">
            Manage contact submissions
          </p>
        </button>
      </div>
    </div>
  );
}
