"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";

export function Avatar() {
  const [srcOk, setSrcOk] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setSrcOk(true);
    };
    img.onerror = () => {
      if (active) setSrcOk(false);
    };
    img.src = profile.avatar;
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="avatar-wrap">
      {srcOk ? (
        <img className="avatar" src={profile.avatar} alt={`Foto de ${profile.name}`} />
      ) : (
        <div className="avatar-fallback" role="img" aria-label="Iniciales CDF. Coloca tu foto en public/avatar.png">
          {profile.initials}
        </div>
      )}
    </div>
  );
}
