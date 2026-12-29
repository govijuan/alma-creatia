"use client";

import { useState } from "react";
import { FaCircleCheck } from "react-icons/fa6";

type FormStatus = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-white/40 outline-none transition-colors duration-200 focus:border-white/50 focus:bg-white/15";

const labelClass =
  "mb-2 block text-sm font-semibold uppercase tracking-[0.08em] text-white/70";

const ContactForm = () => {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setErrorMessage("Por favor completa tu nombre, correo y mensaje.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(data?.error ?? "No pudimos enviar tu mensaje.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No pudimos enviar tu mensaje. Inténtalo de nuevo."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-8 text-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        <FaCircleCheck className="text-5xl text-emerald-300" />
        <h2 className="text-3xl">¡Mensaje enviado!</h2>
        <p className="max-w-sm text-white/80">
          Gracias por escribirnos. Te responderemos muy pronto a la dirección de
          correo que nos compartiste.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white/20"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/[0.07] p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-8"
    >
      <div>
        <h2 className="text-3xl font-bold">Escríbenos</h2>
        <p className="mt-1 text-white/70">
          Cuéntanos tu idea y te responderemos con una propuesta.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contacto-name" className={labelClass}>
            Nombre *
          </label>
          <input
            id="contacto-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Tu nombre"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contacto-email" className={labelClass}>
            Correo *
          </label>
          <input
            id="contacto-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="tu@correo.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contacto-phone" className={labelClass}>
            Teléfono
          </label>
          <input
            id="contacto-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+57 300 000 0000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contacto-subject" className={labelClass}>
            Asunto
          </label>
          <input
            id="contacto-subject"
            name="subject"
            type="text"
            placeholder="Branding, web, colaboración…"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contacto-message" className={labelClass}>
          Mensaje *
        </label>
        <textarea
          id="contacto-message"
          name="message"
          required
          rows={5}
          placeholder="Cuéntanos sobre tu proyecto…"
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200"
        >
          {errorMessage}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
