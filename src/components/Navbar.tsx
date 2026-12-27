import { useState } from "react";
import { navLinks, profile } from "../data";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header id="top" className="bg-mat text-white">
      <nav aria-label="Main" className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-8">
        <a href="#top" className="font-display text-lg font-bold" style={{ fontStretch: "120%" }}>
          {profile.name}
        </a>
        <button
          type="button"
          className="min-h-11 px-2 font-semibold underline underline-offset-4 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close menu" : "Menu"}
        </button>
        <ul
          id="menu"
          className={`${open ? "flex" : "hidden"} w-full flex-col pb-4 text-lg md:flex md:w-auto md:flex-row md:gap-7 md:pb-0 md:text-base`}
        >
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-2.5 decoration-2 underline-offset-[6px] hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="block py-2.5 decoration-2 underline-offset-[6px] hover:underline">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
