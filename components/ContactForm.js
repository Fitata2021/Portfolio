"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";
import { openMail } from "@/components/mail";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nombre = String(data.get("nombre") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    if (!profile.email) {
      setStatus("Falta el correo de destino. Escríbelo en lib/profile.js, en el campo email.");
      return;
    }

    const subject = `Portafolio — ${nombre}`;
    const body = `Nombre: ${nombre}\n\n${mensaje}`;
    openMail(profile.email, { subject, body });
    setStatus(`Se preparó el mensaje para ${profile.email}.`);
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Nombre
        <input name="nombre" type="text" autoComplete="name" required />
      </label>
      <label>
        Mensaje
        <textarea name="mensaje" rows={5} required />
      </label>
      <button className="btn btn-gold" type="submit">
        Preparar correo
      </button>
      <p className="status" role="status">
        {status}
      </p>
    </form>
  );
}
