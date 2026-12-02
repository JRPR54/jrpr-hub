import type { CharacterId } from "@/lib/types";

export function CharacterAvatar({
  id,
  size = 48,
  title,
}: {
  id: CharacterId;
  size?: number;
  title?: string;
}) {
  return (
    <svg
      className="avatar"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="64" height="64" rx="18" fill="#101d33" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="16.5" fill="none" stroke="rgba(229,184,75,0.45)" />
      {id === "coqui" && <Coqui />}
      {id === "faro" && <Faro />}
      {id === "garita" && <Garita />}
      {id === "flamboyan" && <Flamboyan />}
      {id === "yunque" && <Yunque />}
      {id === "lucero" && <Lucero />}
    </svg>
  );
}

function Coqui() {
  return (
    <g>
      <ellipse cx="32" cy="38" rx="16" ry="12" fill="#e5b84b" />
      <circle cx="22" cy="24" r="7" fill="#f2ca68" />
      <circle cx="42" cy="24" r="7" fill="#f2ca68" />
      <circle cx="22" cy="24" r="3" fill="#070d19" />
      <circle cx="42" cy="24" r="3" fill="#070d19" />
      <path d="M26 40c2 3 10 3 12 0" fill="none" stroke="#e53945" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Faro() {
  return (
    <g>
      <path d="M32 10l8 8H24l8-8z" fill="#e5b84b" />
      <rect x="26" y="18" width="12" height="28" rx="2" fill="#d7e4f8" />
      <rect x="28" y="22" width="8" height="5" fill="#e53945" />
      <rect x="28" y="30" width="8" height="5" fill="#38bdf8" />
      <rect x="22" y="46" width="20" height="6" rx="2" fill="#e5b84b" />
    </g>
  );
}

function Garita() {
  return (
    <g>
      <path d="M14 30h36v4H14z" fill="#e5b84b" />
      <path d="M18 34h28v16H18z" fill="#1c3358" />
      <path d="M27 38h10v12H27z" fill="#070d19" />
      <path d="M27 38c0 6 10 6 10 0" fill="#e53945" />
      <rect x="30" y="44" width="4" height="6" fill="#e5b84b" />
    </g>
  );
}

function Flamboyan() {
  return (
    <g>
      <circle cx="32" cy="34" r="6" fill="#e5b84b" />
      <ellipse cx="32" cy="18" rx="6" ry="10" fill="#e53945" />
      <ellipse cx="32" cy="50" rx="6" ry="10" fill="#e53945" />
      <ellipse cx="16" cy="34" rx="10" ry="6" fill="#f2ca68" />
      <ellipse cx="48" cy="34" rx="10" ry="6" fill="#f2ca68" />
    </g>
  );
}

function Yunque() {
  return (
    <g>
      <path d="M8 50 L32 16 L56 50 Z" fill="#1c3358" />
      <path d="M24 28 L32 16 L40 28 Z" fill="#e5b84b" />
      <path d="M18 22v8M24 16v8M40 18v8M46 24v8" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 50h44" stroke="#e53945" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Lucero() {
  return (
    <g>
      <path d="M32 12l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#e5b84b" />
      <rect x="20" y="42" width="24" height="12" rx="2" fill="#e53945" />
      <path d="M32 42v12" stroke="#f2ca68" strokeWidth="2" />
    </g>
  );
}
