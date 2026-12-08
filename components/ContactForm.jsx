"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, Sparkles } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    subject: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [lastSubmittedKey, setLastSubmittedKey] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    if (name === "mobileNumber") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, mobileNumber: digitsOnly }));
      setFieldErrors((prev) => ({ ...prev, mobileNumber: "" }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validateForm() {
    const errors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      errors.mobileNumber =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }

    if (trimmedSubject.length < 2) {
      errors.subject = "Please enter a subject (at least 2 characters).";
    }

    if (trimmedMessage.length < 5) {
      errors.message = "Please enter your message (at least 5 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validateForm()) return;

    const currentKey = `${formData.mobileNumber}|${formData.subject
      .trim()
      .toLowerCase()}|${formData.message.trim().toLowerCase()}`;

    if (lastSubmittedKey && currentKey === lastSubmittedKey) {
      setStatus("error");
      setSubmitError("This message has already been submitted.");
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          mobileNumber: formData.mobileNumber,
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to send your message.");
      }

      setLastSubmittedKey(currentKey);
      setSubmittedData(result.contact);
      setStatus("success");
    } catch (error) {
      setSubmitError(
        error.message || "Something went wrong while sending your message."
      );
      setStatus("error");
    }
  }

  if (status === "success" && submittedData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[#E7C8BF] bg-white p-7 shadow-[0_20px_50px_-28px_rgba(38,32,35,0.16)] sm:p-9"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5DCE5] text-[#C76B91]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B91]">
          Message Sent
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium text-[#262023]">
          Thank you for reaching out, {submittedData.fullName}.
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#574C51]">
          Your message regarding <strong>{submittedData.subject}</strong> has
          been received by THE POONAM SALON.
        </p>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setSubmittedData(null);
            setFormData({
              fullName: "",
              mobileNumber: "",
              subject: "",
              message: "",
            });
          }}
          className="mt-6 rounded-full border border-[#C76B91] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C76B91] transition hover:bg-[#C76B91] hover:text-white"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#EED3DD] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(38,32,35,0.16)] sm:p-9"
    >
      <div className="flex items-center justify-between border-b border-[#F3E2E9] pb-5">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#262023] sm:text-3xl">
            Send Us a Message
          </h2>
          <p className="mt-1 text-sm text-[#574C51]">
            Have a question about our hair services or treatments? Write to us.
          </p>
        </div>
        <Sparkles className="hidden h-6 w-6 text-[#C69386] sm:block" />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contactFullName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3F44]"
          >
            Full Name *
          </label>
          <input
            id="contactFullName"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="mt-2 w-full rounded-xl border border-[#E6CCD6] bg-[#FDF8FA] px-4 py-3 text-sm text-[#262023] outline-none transition focus:border-[#C76B91] focus:bg-white focus:ring-2 focus:ring-[#F5DCE5]"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contactMobile"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3F44]"
          >
            Mobile Number (10-digit Indian) *
          </label>
          <div className="mt-2 flex overflow-hidden rounded-xl border border-[#E6CCD6] bg-[#FDF8FA] focus-within:border-[#C76B91] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F5DCE5]">
            <span className="flex items-center border-r border-[#E6CCD6] bg-[#F5DCE5]/45 px-3.5 text-xs font-semibold text-[#4A3F44]">
              +91
            </span>
            <input
              id="contactMobile"
              name="mobileNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              required
              value={formData.mobileNumber}
              onChange={handleChange}
              placeholder="9876543210"
              aria-invalid={Boolean(fieldErrors.mobileNumber)}
              className="w-full bg-transparent px-4 py-3 text-sm text-[#262023] outline-none"
            />
          </div>
          {fieldErrors.mobileNumber && (
            <p className="mt-1.5 text-xs text-red-700">
              {fieldErrors.mobileNumber}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contactSubject"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3F44]"
          >
            Subject *
          </label>
          <input
            id="contactSubject"
            name="subject"
            type="text"
            required
            maxLength={120}
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g., Hair Treatment Inquiry"
            aria-invalid={Boolean(fieldErrors.subject)}
            className="mt-2 w-full rounded-xl border border-[#E6CCD6] bg-[#FDF8FA] px-4 py-3 text-sm text-[#262023] outline-none transition focus:border-[#C76B91] focus:bg-white focus:ring-2 focus:ring-[#F5DCE5]"
          />
          {fieldErrors.subject && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.subject}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contactMessage"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3F44]"
          >
            Message *
          </label>
          <textarea
            id="contactMessage"
            name="message"
            rows={4}
            required
            maxLength={1000}
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            aria-invalid={Boolean(fieldErrors.message)}
            className="mt-2 w-full rounded-xl border border-[#E6CCD6] bg-[#FDF8FA] px-4 py-3 text-sm text-[#262023] outline-none transition focus:border-[#C76B91] focus:bg-white focus:ring-2 focus:ring-[#F5DCE5]"
          />
          {fieldErrors.message && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      {status === "error" && submitError && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {submitError}
        </p>
      )}

      <div className="mt-7 flex justify-end border-t border-[#F3E2E9] pt-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C76B91] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#B2587D] disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-[#F5DCE5]" />
              Send Message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
