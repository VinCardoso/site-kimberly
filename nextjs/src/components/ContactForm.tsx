"use client";

import { useState } from "react";

const SUBJECT_OPTIONS = [
  "Direito de Família",
  "Direito das Sucessões",
  "Direito Internacional de Família e Sucessões",
  "Consultoria Jurídica",
  "Outros assuntos",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      acceptContact: formData.get("acceptContact") === "on",
      acceptPrivacy: formData.get("acceptPrivacy") === "on",
    };

    if (!data.acceptPrivacy) {
      setErrorMessage("É necessário aceitar a política de privacidade.");
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Erro ao enviar mensagem.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao enviar mensagem."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-[var(--cream-clean)] p-6">
        <p className="font-body text-[var(--deep-olive)]">
          Mensagem enviada com sucesso. O escritório entrará em contato em
          breve.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block font-body text-sm font-medium text-[var(--deep-olive)]"
        >
          Nome completo *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-lg border border-[var(--emerald-shadow)]/40 bg-white px-4 py-3 font-body text-[var(--deep-olive)] focus:border-[var(--emerald-shadow)] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-body text-sm font-medium text-[var(--deep-olive)]"
        >
          E-mail *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-[var(--emerald-shadow)]/40 bg-white px-4 py-3 font-body text-[var(--deep-olive)] focus:border-[var(--emerald-shadow)] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-2 block font-body text-sm font-medium text-[var(--deep-olive)]"
        >
          Telefone/WhatsApp *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full rounded-lg border border-[var(--emerald-shadow)]/40 bg-white px-4 py-3 font-body text-[var(--deep-olive)] focus:border-[var(--emerald-shadow)] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="subject"
          className="mb-2 block font-body text-sm font-medium text-[var(--deep-olive)]"
        >
          Assunto *
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="w-full rounded-lg border border-[var(--emerald-shadow)]/40 bg-white px-4 py-3 font-body text-[var(--deep-olive)] focus:border-[var(--emerald-shadow)] focus:outline-none"
        >
          <option value="">Selecione</option>
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-body text-sm font-medium text-[var(--deep-olive)]"
        >
          Mensagem *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-lg border border-[var(--emerald-shadow)]/40 bg-white px-4 py-3 font-body text-[var(--deep-olive)] focus:border-[var(--emerald-shadow)] focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="acceptContact"
            className="mt-1 rounded border-[var(--emerald-shadow)]/40"
          />
          <span className="font-body text-sm text-[var(--deep-olive)]">
            Aceito receber contato por e-mail e WhatsApp
          </span>
        </label>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="acceptPrivacy"
            required
            className="mt-1 rounded border-[var(--emerald-shadow)]/40"
          />
          <span className="font-body text-sm text-[var(--deep-olive)]">
            Li e aceito a política de privacidade *
          </span>
        </label>
      </div>

      {errorMessage && (
        <p className="font-body text-sm text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--emerald-shadow)] px-6 py-3 font-body text-sm font-medium text-white transition hover:bg-[var(--deep-olive)] disabled:opacity-50"
      >
        {status === "loading" ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}
