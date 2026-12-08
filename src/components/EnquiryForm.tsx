"use client";

import React, { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { ENQUIRY_TYPES, type EnquiryTypeId } from "@/data/visit";
import { trackCtaClick } from "@/lib/analytics";
import { MagneticButton } from "./MagneticButton";

interface EnquiryFormProps {
  initialType?: EnquiryTypeId;
  initialTopic?: string;
}

export function EnquiryForm({ initialType = "stay", initialTopic = "" }: EnquiryFormProps) {
  const [enquiryType, setEnquiryType] = useState<EnquiryTypeId>(initialType);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(initialTopic ? `Regarding: ${initialTopic}` : "");
  const [errors, setErrors] = useState<{ name?: string; contact?: string; message?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  useEffect(() => {
    setEnquiryType(initialType);
  }, [initialType]);

  useEffect(() => {
    if (initialTopic) setMessage(`Regarding: ${initialTopic}`);
  }, [initialTopic]);

  const validate = () => {
    const next: { name?: string; contact?: string; message?: string } = {};
    if (name.trim().length < 2) next.name = "Please share your name.";
    if (contact.trim().length < 4) next.contact = "Please enter an email address or phone number.";
    if (message.trim().length < 5) next.message = "Please add a short note about your visit or enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setServerMsg("");
    trackCtaClick({ event: "Enquire", label: `Submit enquiry (${enquiryType})` });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message, type: enquiryType }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMsg(data.error || "Unable to send your enquiry right now.");
        return;
      }
      setStatus("success");
      setServerMsg(`${data.message} (${data.id})`);
      setName("");
      setContact("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setServerMsg("Network error while sending enquiry. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <span className="block text-[13px] font-medium uppercase tracking-[0.16em] text-[#B56545]">
          Enquiry type
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {ENQUIRY_TYPES.map((t) => {
            const selected = enquiryType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setEnquiryType(t.id)}
                className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-colors ${
                  selected
                    ? "border-[#2F4728] bg-[#2F4728] text-white"
                    : "border-[#B9AD94] bg-[#FBF7EE] text-[#40342D] hover:bg-[#F6F0E4]"
                }`}
              >
                {t.title}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="enq-name" className="block text-[14px] font-medium text-[#40342D]">
          Name
        </label>
        <input
          id="enq-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "enq-name-err" : undefined}
          placeholder="Your full name"
          className="mt-1.5 block min-h-[44px] w-full rounded-[4px] border border-[#B9AD94] bg-[#FBF7EE] px-3 text-[15px] text-[#40342D] placeholder:text-[#40342D]/50"
        />
        {errors.name && (
          <p id="enq-name-err" role="alert" className="mt-1 text-[13px] text-[#5A2525]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enq-contact" className="block text-[14px] font-medium text-[#40342D]">
          Email or phone
        </label>
        <input
          id="enq-contact"
          name="contact"
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "enq-contact-err" : undefined}
          placeholder="Email address or phone number"
          className="mt-1.5 block min-h-[44px] w-full rounded-[4px] border border-[#B9AD94] bg-[#FBF7EE] px-3 text-[15px] text-[#40342D] placeholder:text-[#40342D]/50"
        />
        {errors.contact && (
          <p id="enq-contact-err" role="alert" className="mt-1 text-[13px] text-[#5A2525]">
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-[14px] font-medium text-[#40342D]">
          Message
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enq-message-err" : undefined}
          placeholder="Dates, group size or what you have in mind"
          className="mt-1.5 block min-h-[88px] w-full rounded-[4px] border border-[#B9AD94] bg-[#FBF7EE] px-3 py-2.5 text-[15px] text-[#40342D] placeholder:text-[#40342D]/50"
        />
        {errors.message && (
          <p id="enq-message-err" role="alert" className="mt-1 text-[13px] text-[#5A2525]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 py-1 text-[14px]">
        <span className="placeholder-tag">{SITE_CONFIG.contact.whatsapp}</span>
        <span className="placeholder-tag">{SITE_CONFIG.contact.phone}</span>
        <span className="placeholder-tag">{SITE_CONFIG.contact.email}</span>
      </div>

      {status === "success" && (
        <div role="status" className="rounded-[4px] border border-[#2F4728]/30 bg-[#FBF7EE] p-3.5 text-[14px] text-[#2F4728]">
          {serverMsg}
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="rounded-[4px] border border-[#5A2525]/30 bg-[#FBF7EE] p-3.5 text-[14px] text-[#5A2525]">
          {serverMsg}
        </div>
      )}

      <MagneticButton
        type="submit"
        variant="forest"
        disabled={status === "submitting"}
        trackLabel="Visit Form Submit"
      >
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </MagneticButton>
    </form>
  );
}
