"use client";

import React, { useId, useState } from "react";
import { MagneticButton } from "./MagneticButton";
import { trackCtaClick } from "@/lib/analytics";

interface NewsletterProps {
  description?: string;
  onYellow?: boolean;
}

export function Newsletter({ description, onYellow = false }: NewsletterProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");
    trackCtaClick({ event: "Enquire", label: "Newsletter Join" });

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-[440px]">
      {description && (
        <p className={`mb-3 text-[15px] leading-[1.6] ${onYellow ? "text-[#2A1D10]/90" : "text-white/95"}`}>
          {description}
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-invalid={status === "error"}
          aria-describedby={feedback ? `${inputId}-msg` : undefined}
          className={`min-h-[44px] flex-1 rounded-full bg-[#FBF7EE] px-[18px] text-[15px] text-[#2A1D10] placeholder:text-[#40342D]/60 ${
            onYellow ? "border border-[#2A1D10]/20 focus:border-[#2F4728] focus:outline-none" : "border-0"
          }`}
        />
        <MagneticButton
          type="submit"
          variant={onYellow ? "forest" : "mustard"}
          disabled={status === "submitting"}
          showArrow={false}
          trackLabel="Newsletter Submit"
        >
          {status === "submitting" ? "Joining..." : "Join"}
        </MagneticButton>
      </form>
      {feedback && (
        <p
          id={`${inputId}-msg`}
          role={status === "error" ? "alert" : "status"}
          className={`mt-2 text-[13px] font-medium ${
            status === "error"
              ? onYellow
                ? "text-[#5A2525]"
                : "text-[#EBC66A]"
              : onYellow
                ? "text-[#2F4728]"
                : "text-white/95"
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
