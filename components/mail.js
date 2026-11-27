"use client";

export function gmailCompose(email, { subject = "", body = "" } = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function openMail(email, { subject = "", body = "" } = {}) {
  const mailto = new URL(`mailto:${email}`);
  if (subject) mailto.searchParams.set("subject", subject);
  if (body) mailto.searchParams.set("body", body);

  const fallback = window.open(gmailCompose(email, { subject, body }), "_blank");
  let handedOff = false;
  const markHandedOff = () => {
    handedOff = true;
  };
  window.addEventListener("blur", markHandedOff);
  window.location.href = mailto.toString();

  window.setTimeout(() => {
    window.removeEventListener("blur", markHandedOff);
    if (!fallback || fallback.closed) return;
    if (handedOff || document.hidden) fallback.close();
  }, 700);
}

export function MailButton({ email, className, children }) {
  if (!email) {
    return (
      <a className={className} href="#contacto">
        {children}
      </a>
    );
  }

  return (
    <a
      className={className}
      href={`mailto:${email}`}
      onClick={(event) => {
        event.preventDefault();
        openMail(email);
      }}
    >
      {children}
    </a>
  );
}
