"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { invitationData } from "@/types/invitation";

export default function RSVPForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const open = () => {
    setError("");
    setIsOpen(true);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), attendance: "attending" }),
      });
      if (!res.ok) throw new Error(`RSVP failed with status ${res.status}`);
      setIsOpen(false);
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to submit RSVP:", err);
      setError(`Sorry, your reply could not be sent. Please call us on ${invitationData.phone}.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-[85%] mx-auto">
      <div className="text-center mb-3">
        <h3 className="font-title text-[18px] tracking-[0.2em] text-[#5A0F1F] uppercase font-bold">
          RSVP
        </h3>
        <p className="font-body text-[14px] text-[#22335C] mt-1 font-semibold leading-snug">
          {invitationData.rsvpBy
            ? `Please let us know before ${invitationData.rsvpBy}`
            : "Will you be joining us?"}
        </p>
      </div>

      {submitted ? (
        <motion.div
          role="status"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center gap-2.5 w-full min-h-[52px] px-3 py-2 rounded-xl border border-[#C9A24F] bg-[#FBF1DC] text-[#5A0F1F]"
        >
          <Check size={20} className="shrink-0" aria-hidden="true" />
          <p className="font-body text-[15px] font-semibold leading-tight">
            Thank you! We look forward to celebrating with you.
          </p>
        </motion.div>
      ) : (
        <motion.button
          type="button"
          onClick={open}
          whileTap={{ scale: 0.97 }}
          animate={{
            boxShadow: [
              "0 4px 8px rgba(90, 15, 31, 0.2)",
              "0 6px 20px rgba(90, 15, 31, 0.5)",
              "0 4px 8px rgba(90, 15, 31, 0.2)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center gap-3 w-full min-h-[60px] px-2 rounded-xl border border-[#C9A24F] bg-[#5A0F1F] text-[#FBF1DC] font-title text-[11px] min-[380px]:text-[12px] font-bold tracking-wide min-[380px]:tracking-wider uppercase whitespace-nowrap cursor-pointer"
        >
          <Heart size={18} className="shrink-0 fill-current" aria-hidden="true" />
          <span className="leading-snug">
            Click here to
            <br />
            confirm my attendance
          </span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-labelledby="rsvp-title"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={submit}
              className="bg-[#FDFBF7] rounded-2xl p-6 w-full max-w-xs relative shadow-2xl border border-[#C9A24F]"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsOpen(false)}
                className="absolute top-1 right-1 w-11 h-11 text-[#5A0F1F]/70 hover:text-[#5A0F1F]"
              >
                ✕
              </button>
              <h4
                id="rsvp-title"
                className="font-title text-[16px] text-[#5A0F1F] font-bold text-center mb-3 uppercase tracking-widest"
              >
                Join Us
              </h4>
              <label
                htmlFor="rsvp-name"
                className="block text-[15px] text-center text-[#22335C] mb-4"
              >
                Please enter your name to confirm your attendance.
              </label>
              <input
                id="rsvp-name"
                type="text"
                autoComplete="name"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F3E6CC]/30 border border-[#5A0F1F]/30 rounded-xl px-4 py-3 text-[#5A0F1F] outline-none focus:border-[#5A0F1F] mb-4 placeholder:text-[#5A0F1F]/50 text-base"
              />
              <button
                type="submit"
                disabled={!name.trim() || isLoading}
                className="w-full min-h-[48px] bg-[#5A0F1F] text-[#FBF1DC] rounded-xl font-title text-[12px] font-bold tracking-widest uppercase disabled:opacity-50"
              >
                {isLoading ? "Sending..." : "Confirm"}
              </button>
              {error && (
                <p role="alert" className="mt-3 text-[14px] text-center text-[#A8324A] font-semibold">
                  {error}
                </p>
              )}
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
