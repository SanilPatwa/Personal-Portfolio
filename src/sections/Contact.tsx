import { useState, type FormEvent } from "react";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from "react-icons/fi";
import { profile } from "../data";
import { Magnetic } from "../components/Magnetic";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

// EmailJS keys come from .env (see .env.example). They are public keys by design.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill this hidden field, bots usually do
    if (data.get("company")) return;

    // No EmailJS keys yet → open the visitor's email app instead
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      // Loaded only when someone actually sends, so it doesn't slow the first page load
      const emailjs = (await import("@emailjs/browser")).default;
      // Your EmailJS template should use {{name}}, {{email}} and {{message}}
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const socials = [
    { label: "Email", href: `mailto:${profile.email}`, text: profile.email, Icon: FiMail },
    ...(profile.phone ? [{ label: "Phone", href: `tel:${profile.phone}`, text: profile.phone, Icon: FiPhone }] : []),
    { label: "GitHub", href: profile.github, text: "GitHub", Icon: FiGithub },
    { label: "LinkedIn", href: profile.linkedin, text: "LinkedIn", Icon: FiLinkedin },
  ];

  const input =
    "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="06" label="Contact" title="Let's build something." />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-8">
          <p className="text-lg leading-relaxed text-muted">
            I'm {profile.status.toLowerCase()} and {profile.workPreference.toLowerCase()}. The fastest way to reach me is
            email. I usually reply within a day.
          </p>
          <ul className="space-y-3">
            {socials.map(({ label, href, text, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface/50 p-4 transition-colors hover:border-accent/50"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-xl text-accent transition-transform group-hover:scale-110">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs tracking-widest text-muted uppercase">{label}</span>
                    <span className="font-medium break-all">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-line bg-surface/60 p-6 backdrop-blur-sm md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-muted">Name</span>
                <input name="name" required autoComplete="name" className={input} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-muted">Email</span>
                <input name="email" type="email" required autoComplete="email" className={input} placeholder="you@company.com" />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Message</span>
              <textarea name="message" required rows={5} className={`${input} resize-none`} placeholder="Tell me about the role or project…" />
            </label>

            {/* Honeypot (hidden from people and screen readers) */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-bg transition-opacity disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"} <FiSend aria-hidden="true" />
                </button>
              </Magnetic>
              {/* aria-live announces the result to screen readers */}
              <p aria-live="polite" className="text-sm">
                {status === "sent" && <span className="text-emerald-400">Thanks! I'll get back to you soon.</span>}
                {status === "error" && <span className="text-rose-400">Something went wrong. Please email me directly.</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
