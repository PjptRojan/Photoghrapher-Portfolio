"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Clock, Check, MessageCircle } from "lucide-react";
import toast from "react-hot-toast";

const mockInquiries = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 555-0123",
    eventType: "Wedding",
    eventDate: "2026-06-15",
    message:
      "Hi! My fiancé and I are looking for a photographer for our June wedding. We love your cinematic style and would love to discuss packages.",
    status: "pending",
    createdAt: "2026-03-24T10:30:00Z",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@example.com",
    phone: "+1 555-0456",
    eventType: "Portrait",
    eventDate: "2026-04-10",
    message:
      "I need professional headshots for my LinkedIn profile. Do you offer mini sessions?",
    status: "read",
    createdAt: "2026-03-22T14:15:00Z",
  },
  {
    id: "3",
    name: "Fashion Brand Co.",
    email: "contact@fashionbrand.com",
    phone: "+1 555-0789",
    eventType: "Fashion",
    eventDate: "2026-05-01",
    message:
      "We're launching our summer collection and need editorial-style photography. Interested in a 2-day shoot.",
    status: "confirmed",
    createdAt: "2026-03-20T09:00:00Z",
  },
  {
    id: "4",
    name: "Emily & James",
    email: "emily.james@example.com",
    phone: "",
    eventType: "Wedding",
    eventDate: "2026-09-20",
    message:
      "Looking for wedding + engagement photo package. September wedding at an outdoor venue.",
    status: "pending",
    createdAt: "2026-03-19T16:45:00Z",
  },
];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/20 text-yellow-400",
  read: "bg-blue-500/20 text-blue-400",
  confirmed: "bg-green-500/20 text-green-400",
};

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock size={12} />,
  read: <Mail size={12} />,
  confirmed: <Check size={12} />,
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState(mockInquiries);
  const [selectedInquiry, setSelectedInquiry] = useState<string | null>(null);

  const updateStatus = (id: string, status: string) => {
    setInquiries(
      inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    toast.success(`Inquiry marked as ${status}`);
  };

  const selected = inquiries.find((i) => i.id === selectedInquiry);

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-8">
        Inquiry Management
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiry List */}
        <div className="lg:col-span-2 space-y-3">
          {inquiries.map((inquiry, i) => (
            <motion.div
              key={inquiry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedInquiry(inquiry.id)}
              className={`bg-dark-card border rounded-sm p-5 cursor-pointer transition-all ${
                selectedInquiry === inquiry.id
                  ? "border-gold/50"
                  : "border-dark-border/30 hover:border-dark-border"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-light">
                    {inquiry.name}
                  </h3>
                  <p className="text-xs text-muted">{inquiry.email}</p>
                </div>
                <span
                  className={`flex items-center gap-1 px-2 py-1 rounded-sm text-[10px] uppercase tracking-wider ${statusColors[inquiry.status]}`}
                >
                  {statusIcons[inquiry.status]}
                  {inquiry.status}
                </span>
              </div>
              <p className="text-xs text-muted-dark line-clamp-2">
                {inquiry.message}
              </p>
              <div className="flex items-center gap-4 mt-3 text-[10px] text-muted uppercase tracking-wider">
                <span>{inquiry.eventType}</span>
                <span>•</span>
                <span>
                  {new Date(inquiry.createdAt).toLocaleDateString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {selected ? (
            <div className="bg-dark-card border border-dark-border/30 rounded-sm p-6 sticky top-8">
              <h2 className="text-lg font-heading font-bold mb-4">
                {selected.name}
              </h2>

              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <p className="text-sm text-light">{selected.email}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                    Phone
                  </p>
                  <p className="text-sm text-light">
                    {selected.phone || "Not provided"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                    Event Type
                  </p>
                  <p className="text-sm text-gold">{selected.eventType}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-1">
                    Event Date
                  </p>
                  <p className="text-sm text-light">
                    {selected.eventDate
                      ? new Date(selected.eventDate).toLocaleDateString()
                      : "Not specified"}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-[10px] text-muted uppercase tracking-wider mb-2">
                  Message
                </p>
                <p className="text-sm text-muted-dark leading-relaxed bg-dark-lighter p-4 rounded-sm">
                  {selected.message}
                </p>
              </div>

              {/* Status Actions */}
              <div className="space-y-2">
                <p className="text-[10px] text-muted uppercase tracking-wider mb-2">
                  Update Status
                </p>
                <div className="flex gap-2">
                  {["pending", "read", "confirmed"].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(selected.id, status)}
                      className={`px-3 py-1.5 text-[10px] uppercase tracking-wider rounded-sm transition-colors ${
                        selected.status === status
                          ? statusColors[status]
                          : "bg-dark-lighter text-muted hover:text-light"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reply button */}
              <button className="w-full mt-6 flex items-center justify-center gap-2 bg-gold/10 text-gold px-4 py-3 rounded-sm text-sm hover:bg-gold/20 transition-colors">
                <MessageCircle size={16} />
                Reply via Email
              </button>
            </div>
          ) : (
            <div className="bg-dark-card border border-dark-border/30 rounded-sm p-6 text-center">
              <MessageCircle
                size={48}
                className="text-dark-border mx-auto mb-4"
              />
              <p className="text-sm text-muted">
                Select an inquiry to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
