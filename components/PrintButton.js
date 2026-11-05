"use client";

export function PrintButton() {
  return (
    <button className="btn btn-gold no-print" type="button" onClick={() => window.print()}>
      Descargar CV
    </button>
  );
}
