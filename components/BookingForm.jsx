"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Home,
  Loader2,
  Sparkles,
} from "lucide-react";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "@/data/salonData";

const STEPS = [
  { number: 1, label: "Service" },
  { number: 2, label: "Details & Time" },
  { number: 3, label: "Review" },
];

function getTodayInIST() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatTime12Hour(time24) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(time24 || "").trim());
  if (!match) return "";
  const hour24 = Number(match[1]);
  const minutes = match[2];
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:${minutes} ${period}`;
}

function resolveInitialSelection(initialServiceId) {
  if (initialServiceId) {
    const exactService = ALL_SERVICES.find((s) => s.id === initialServiceId);
    if (exactService) {
      return {
        categoryId: exactService.categoryId,
        serviceId: exactService.id,
      };
    }

    const matchedCategory = SERVICE_CATEGORIES.find(
      (c) => c.id === initialServiceId
    );
    if (matchedCategory && matchedCategory.services.length > 0) {
      return {
        categoryId: matchedCategory.id,
        serviceId: matchedCategory.services[0].id,
      };
    }
  }

  return {
    categoryId: SERVICE_CATEGORIES[0].id,
    serviceId: SERVICE_CATEGORIES[0].services[0].id,
  };
}

export default function BookingForm({ initialServiceId = "" }) {
  const initialSelection = resolveInitialSelection(initialServiceId);
  const todayISO = getTodayInIST();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    categoryId: initialSelection.categoryId,
    serviceId: initialSelection.serviceId,
    customerName: "",
    mobileNumber: "",
    appointmentDate: todayISO,
    appointmentTime: "",
    additionalMessage: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");
  const [bookingResult, setBookingResult] = useState(null);

  const selectedCategory =
    SERVICE_CATEGORIES.find((c) => c.id === formData.categoryId) ||
    SERVICE_CATEGORIES[0];

  const selectedService =
    selectedCategory.services.find((s) => s.id === formData.serviceId) ||
    selectedCategory.services[0];

  const formattedPrice = selectedService.isStarting
    ? `${selectedService.price} (Starting)`
    : selectedService.price;

  function handleCategorySelect(categoryId) {
    const category =
      SERVICE_CATEGORIES.find((c) => c.id === categoryId) ||
      SERVICE_CATEGORIES[0];
    setFormData((prev) => ({
      ...prev,
      categoryId: category.id,
      serviceId: category.services[0].id,
    }));
  }

  function handleServiceSelect(serviceId) {
    setFormData((prev) => ({ ...prev, serviceId }));
  }

  function handleInputChange(event) {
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

  function validateStepTwo() {
    const errors = {};
    const trimmedName = formData.customerName.trim();

    if (trimmedName.length < 2) {
      errors.customerName = "Please enter your full name (at least 2 characters).";
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      errors.mobileNumber =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }

    if (!formData.appointmentDate) {
      errors.appointmentDate = "Please choose a preferred date.";
    } else if (formData.appointmentDate < todayISO) {
      errors.appointmentDate = "Past dates cannot be selected.";
    }

    if (!formatTime12Hour(formData.appointmentTime)) {
      errors.appointmentTime = "Please choose your preferred appointment time.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleNextStep() {
    setSubmitError("");
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2 && validateStepTwo()) {
      setStep(3);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitState === "submitting") return;
    if (!validateStepTwo()) {
      setStep(2);
      return;
    }

    setSubmitState("submitting");
    setSubmitError("");

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.customerName.trim(),
          mobileNumber: formData.mobileNumber,
          serviceId: selectedService.id,
          appointmentDate: formData.appointmentDate,
          appointmentTime: formData.appointmentTime,
          additionalMessage: formData.additionalMessage.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit appointment request."
        );
      }

      setBookingResult(result);
      setSubmitState("success");
    } catch (err) {
      setSubmitError(
        err.message || "Something went wrong. Please try again."
      );
      setSubmitState("error");
    }
  }

  if (submitState === "success" && bookingResult?.booking) {
    const saved = bookingResult.booking;
    const whatsapp = bookingResult.whatsapp;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-[#C18879]/60 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(82,29,61,0.2)] sm:p-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F5E5E1] text-[#521D3D]"
        >
          <CheckCircle2 className="h-7 w-7" />
        </motion.div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E6759]">
          Status: {saved.bookingStatus}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#521D3D] sm:text-4xl">
          Your appointment request has been received!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5B4552] sm:text-base">
          Your appointment is pending confirmation from the salon.
        </p>

        <dl className="mt-7 grid gap-4 rounded-2xl border border-[#E4C7BE] bg-[#FCF4F2] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Customer Name
            </dt>
            <dd className="mt-1 font-medium text-[#2D1824]">
              {saved.customerName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Mobile Number
            </dt>
            <dd className="mt-1 font-medium text-[#2D1824]">
              {saved.mobileNumber}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Service Category
            </dt>
            <dd className="mt-1 font-medium text-[#2D1824]">
              {saved.serviceCategory}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Selected Service
            </dt>
            <dd className="mt-1 font-medium text-[#2D1824]">
              {saved.serviceName}
            </dd>
          </div>
          {saved.serviceDuration && (
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                Duration
              </dt>
              <dd className="mt-1 font-medium text-[#2D1824]">
                {saved.serviceDuration}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Service Price
            </dt>
            <dd className="mt-1 font-semibold text-[#521D3D]">
              {saved.servicePrice}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
              Requested Date &amp; Time
            </dt>
            <dd className="mt-1 font-medium text-[#2D1824]">
              {saved.appointmentDate} at {saved.appointmentTime}
            </dd>
          </div>
        </dl>

        {whatsapp && (
          <p className="mt-4 rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-xs text-[#5B4552]">
            Notification status: {whatsapp.message}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#521D3D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF4F2] transition hover:bg-[#3D142C]"
          >
            <Home className="h-4 w-4 text-[#E4C7BE]" />
            Return to Homepage
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitState("idle");
              setBookingResult(null);
              setStep(1);
            }}
            className="rounded-full border border-[#521D3D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#521D3D] transition hover:bg-[#521D3D] hover:text-[#FCF4F2]"
          >
            Submit Another Request
          </button>
        </div>
      </motion.div>
    );
  }

  const progressPercentage = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E4C7BE] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(82,29,61,0.16)] sm:p-9"
    >
      {/* Animated Multi-Step Progress Header */}
      <div className="border-b border-[#F0DDD7] pb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E6759]">
              Step {step} of {STEPS.length}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#521D3D] sm:text-3xl">
              {step === 1 && "Choose Your Service"}
              {step === 2 && "Preferred Time & Your Details"}
              {step === 3 && "Booking Summary"}
            </h2>
          </div>
          <Sparkles className="hidden h-6 w-6 text-[#C18879] sm:block" />
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F5E5E1]">
            <motion.div
              className="h-full rounded-full bg-[#521D3D]"
              initial={false}
              animate={{ width: `${Math.max(12, progressPercentage)}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <ol className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
            {STEPS.map((item) => {
              const completed = step > item.number;
              const current = step === item.number;
              return (
                <li
                  key={item.number}
                  className="flex flex-col items-center gap-1 text-center text-[11px] sm:flex-row sm:items-center sm:gap-2 sm:text-left sm:text-xs"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                      completed
                        ? "bg-[#521D3D] text-[#FCF4F2]"
                        : current
                        ? "border border-[#521D3D] bg-[#F5E5E1] text-[#521D3D]"
                        : "border border-[#E4C7BE] bg-white text-[#9E6759]"
                    }`}
                  >
                    {completed ? <Check className="h-3.5 w-3.5" /> : item.number}
                  </span>
                  <span
                    className={`truncate ${
                      current || completed
                        ? "font-semibold text-[#521D3D]"
                        : "text-[#8A6D77]"
                    }`}
                  >
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Step Content */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Category Selection */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]">
                  1. Select Service Category *
                </span>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {SERVICE_CATEGORIES.map((category) => {
                    const active = category.id === formData.categoryId;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => handleCategorySelect(category.id)}
                        className={`rounded-2xl border px-4 py-3.5 text-left transition ${
                          active
                            ? "border-[#521D3D] bg-[#F5E5E1] text-[#521D3D] ring-1 ring-[#521D3D]"
                            : "border-[#E4C7BE] bg-[#FCF4F2] text-[#5B4552] hover:border-[#C18879]"
                        }`}
                      >
                        <span className="block font-serif text-lg font-medium">
                          {category.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#745B68]">
                          {category.services.length} services
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Selection within Category */}
              <div>
                <label
                  htmlFor="serviceId"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  2. Select Service *
                </label>
                <div className="mt-3 grid gap-2.5">
                  {selectedCategory.services.map((service) => {
                    const selected = service.id === selectedService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleServiceSelect(service.id)}
                        className={`flex flex-col items-start justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left transition min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4 ${
                          selected
                            ? "border-[#521D3D] bg-white ring-2 ring-[#F5E5E1]"
                            : "border-[#E4C7BE] bg-[#FCF4F2] hover:border-[#C18879]"
                        }`}
                      >
                        <span className="text-sm font-medium text-[#2D1824]">
                          {service.name}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          {service.duration && (
                            <span className="rounded-full border border-[#E4C7BE] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#5B4552]">
                              {service.duration}
                            </span>
                          )}
                          <span className="rounded-full bg-[#F5E5E1] px-3 py-1 text-xs font-semibold text-[#521D3D]">
                            {service.price}
                            {service.isStarting ? " (Starting)" : ""}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Selected Price Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C18879]/60 bg-[#FCF4F2] px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E6759]">
                    Selected Service
                  </p>
                  <p className="font-serif text-xl text-[#521D3D]">
                    {selectedService.name}
                  </p>
                  {selectedService.duration && (
                    <p className="mt-0.5 text-xs text-[#5B4552]">
                      Duration: {selectedService.duration}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E6759]">
                    Price
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#521D3D]">
                    {formattedPrice}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="customerName"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  Customer Full Name *
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(fieldErrors.customerName)}
                  className="mt-2 w-full rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-sm text-[#2D1824] outline-none transition focus:border-[#521D3D] focus:bg-white focus:ring-2 focus:ring-[#F5E5E1]"
                />
                {fieldErrors.customerName && (
                  <p className="mt-1.5 text-xs text-red-700">
                    {fieldErrors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mobileNumber"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  Mobile Number (10-digit Indian) *
                </label>
                <div className="mt-2 flex overflow-hidden rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] focus-within:border-[#521D3D] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F5E5E1]">
                  <span className="flex items-center border-r border-[#E4C7BE] bg-[#F5E5E1] px-3.5 text-xs font-semibold text-[#521D3D]">
                    +91
                  </span>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    placeholder="9876543210"
                    aria-invalid={Boolean(fieldErrors.mobileNumber)}
                    className="w-full bg-transparent px-4 py-3 text-sm text-[#2D1824] outline-none"
                  />
                </div>
                {fieldErrors.mobileNumber && (
                  <p className="mt-1.5 text-xs text-red-700">
                    {fieldErrors.mobileNumber}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="appointmentDate"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  Appointment Date *
                </label>
                <div className="relative mt-2">
                  <input
                    id="appointmentDate"
                    name="appointmentDate"
                    type="date"
                    required
                    min={todayISO}
                    value={formData.appointmentDate}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(fieldErrors.appointmentDate)}
                    className="w-full min-w-0 appearance-none rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-sm text-[#2D1824] outline-none transition focus:border-[#521D3D] focus:bg-white focus:ring-2 focus:ring-[#F5E5E1]"
                  />
                </div>
                {fieldErrors.appointmentDate && (
                  <p className="mt-1.5 text-xs text-red-700">
                    {fieldErrors.appointmentDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="appointmentTime"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  Preferred Appointment Time *
                </label>
                <div className="relative mt-2">
                  <input
                    id="appointmentTime"
                    name="appointmentTime"
                    type="time"
                    required
                    value={formData.appointmentTime}
                    onChange={handleInputChange}
                    aria-invalid={Boolean(fieldErrors.appointmentTime)}
                    className="w-full min-w-0 appearance-none rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-sm text-[#2D1824] outline-none transition focus:border-[#521D3D] focus:bg-white focus:ring-2 focus:ring-[#F5E5E1]"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#745B68]">
                  Submitted as a preferred time request pending salon confirmation.
                </p>
                {fieldErrors.appointmentTime && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors.appointmentTime}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="additionalMessage"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#521D3D]"
                >
                  Additional Message (Optional)
                </label>
                <textarea
                  id="additionalMessage"
                  name="additionalMessage"
                  rows={3}
                  maxLength={500}
                  value={formData.additionalMessage}
                  onChange={handleInputChange}
                  placeholder="Share any hair care notes or styling preferences..."
                  className="mt-2 w-full rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-sm text-[#2D1824] outline-none transition focus:border-[#521D3D] focus:bg-white focus:ring-2 focus:ring-[#F5E5E1]"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <dl className="grid gap-4 rounded-2xl border border-[#E4C7BE] bg-[#FCF4F2] p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Customer Name
                  </dt>
                  <dd className="mt-1 font-medium text-[#2D1824]">
                    {formData.customerName.trim()}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Mobile Number
                  </dt>
                  <dd className="mt-1 font-medium text-[#2D1824]">
                    {formData.mobileNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Selected Category
                  </dt>
                  <dd className="mt-1 font-medium text-[#2D1824]">
                    {selectedCategory.title}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Selected Service
                  </dt>
                  <dd className="mt-1 font-medium text-[#2D1824]">
                    {selectedService.name}
                  </dd>
                </div>
                {selectedService.duration && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                      Duration
                    </dt>
                    <dd className="mt-1 font-medium text-[#2D1824]">
                      {selectedService.duration}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Service Price
                  </dt>
                  <dd className="mt-1 font-semibold text-[#521D3D]">
                    {formattedPrice}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Requested Date
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-medium text-[#2D1824]">
                    <Calendar className="h-3.5 w-3.5 text-[#C18879]" />
                    {formData.appointmentDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                    Requested Time
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-medium text-[#2D1824]">
                    <Clock className="h-3.5 w-3.5 text-[#C18879]" />
                    {formatTime12Hour(formData.appointmentTime)}
                  </dd>
                </div>
                {formData.additionalMessage.trim() && (
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#745B68]">
                      Additional Message
                    </dt>
                    <dd className="mt-1 text-[#5B4552]">
                      {formData.additionalMessage.trim()}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="rounded-xl border border-[#E4C7BE] bg-[#FCF4F2] px-4 py-3 text-xs leading-relaxed text-[#5B4552]">
                Please review your request carefully. Submitting sends an
                appointment request with status <strong>Pending</strong>; the
                salon will contact you to confirm availability.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {submitState === "error" && submitError && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {submitError}
        </p>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#F0DDD7] pt-6 sm:flex-row sm:items-center">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => {
              setSubmitError("");
              setStep((prev) => prev - 1);
            }}
            disabled={submitState === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#521D3D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#521D3D] transition hover:bg-[#521D3D] hover:text-[#FCF4F2] disabled:opacity-60 sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        ) : (
          <span className="text-center text-xs text-[#745B68] sm:text-left">
            You can update your service anytime before submitting.
          </span>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#521D3D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF4F2] transition hover:bg-[#3D142C] sm:w-auto"
          >
            Continue
            <ArrowRight className="h-4 w-4 text-[#E4C7BE]" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#521D3D] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF4F2] shadow-sm transition hover:bg-[#3D142C] disabled:opacity-60 sm:w-auto"
          >
            {submitState === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 text-[#E4C7BE]" />
                Confirm Appointment Request
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
