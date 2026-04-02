"use client";

import Link from "next/link";
import { Camera, WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark px-6">
      <div className="text-center max-w-md">
        <WifiOff size={64} className="text-gold mx-auto mb-6" strokeWidth={1} />
        <h1 className="text-3xl font-heading font-bold text-light mb-4">
          You&apos;re Offline
        </h1>
        <p className="text-muted mb-8 leading-relaxed">
          It looks like you&apos;ve lost your internet connection.
          Some content may still be available from your cached visits.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-dark-border text-light px-6 py-3 text-sm tracking-wider hover:border-gold hover:text-gold transition-all"
        >
          <Camera size={16} />
          Try Again
        </Link>
      </div>
    </div>
  );
}
