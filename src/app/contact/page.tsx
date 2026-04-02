"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import { photographerInfo } from "@/lib/mock-data";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          eventType: "",
          eventDate: "",
          message: "",
        });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Contact Me"
          subtitle="Let's create something beautiful together"
        />

        {/* Social Icons Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-5 mb-16"
        >
          {["Instagram", "Facebook", "Twitter", "Pinterest"].map((platform) => (
            <a
              key={platform}
              href={
                photographerInfo.social[
                  platform.toLowerCase() as keyof typeof photographerInfo.social
                ] || "#"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 border border-dark-border rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
            >
              <span className="text-xs font-bold">
                {platform.charAt(0)}
              </span>
            </a>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    placeholder="NAME"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-dark-border/50 py-3 text-light text-sm tracking-wider placeholder:text-muted-dark focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="EMAIL"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-dark-border/50 py-3 text-light text-sm tracking-wider placeholder:text-muted-dark focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="tel"
                    placeholder="PHONE"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-dark-border/50 py-3 text-light text-sm tracking-wider placeholder:text-muted-dark focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <select
                    value={formData.eventType}
                    onChange={(e) =>
                      setFormData({ ...formData, eventType: e.target.value })
                    }
                    required
                    className="w-full bg-transparent border-b border-dark-border/50 py-3 text-sm tracking-wider text-muted-dark focus:border-gold focus:outline-none transition-colors [&>option]:bg-dark-lighter [&>option]:text-light"
                  >
                    <option value="">EVENT TYPE</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) =>
                    setFormData({ ...formData, eventDate: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-dark-border/50 py-3 text-sm tracking-wider text-muted-dark focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div>
                <textarea
                  placeholder="MESSAGE"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-dark-border/50 py-3 text-light text-sm tracking-wider placeholder:text-muted-dark focus:border-gold focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="border border-dark-border text-light px-8 py-3 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
              >
                <Send size={14} />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>

          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Quick Contact */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-gold">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider mb-1">
                    Location
                  </p>
                  <p className="text-light text-sm">
                    Kathmandu, Nepal
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-gold">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider mb-1">
                    Phone
                  </p>
                  <p className="text-light text-sm">+977 98XX XXX XXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-gold">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <p className="text-light text-sm">hello@bobsmith.com</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative h-64 bg-dark-lighter border border-dark-border/30 rounded-sm overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.65453412246!2d85.25564969754988!3d27.708955816498675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2044600!5e0!3m2!1sen!2snp!4v1679900000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
