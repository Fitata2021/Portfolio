"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nombre = String(data.get("nombre") || "").trim();
    const correo = String(data.get("correo") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    if (!profile.email) {
      setStatus("Falta el correo de destino. Escríbelo en lib/profile.js, en el campo email.");
      return;
    }

    const subject = encodeURIComponent(`Portafolio — ${nombre}`);
    const body = encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${correo}\n\n${mensaje}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Se abrió tu aplicación de correo con el mensaje.");
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Nombre
        <input name="nombre" type="text" autoComplete="name" required />
      </label>
      <label>
        Correo
        <input name="correo" type="email" autoComplete="email" required />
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
