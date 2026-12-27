import { useState, type FormEvent } from "react";
import { LedStrip } from "../components/LedStrip";
import { StretchHeading } from "../components/StretchHeading";
import { profile } from "../data";

// EmailJS keys come from .env (see .env.example). They are public keys by design.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

type Status = "idle" | "sending" | "sent" | "opened" | "error";

const field = "mt-1.5 block w-full rounded-[4px] border-2 border-ink bg-white px-4 py-3 text-ink";

/** `powered` turns true when the wire that runs down the page plugs into the sign. */
export function Contact({ powered }: { powered: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill this hidden field, bots usually do
    if (data.get("company")) return;

    // No EmailJS keys yet → open the visitor's email app instead
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("opened");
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
      setName("");
    } catch {
      setStatus("error");
    }
  }

  const firstName = name.trim().split(/\s+/)[0];
  const sign = status === "sent" ? "SENT" : firstName ? `HI ${firstName}` : "SAY HI";

  return (
    <section id="contact" className="bg-wire-yellow">
      <LedStrip text={powered ? sign : ""} />
      <div className="wrap grid gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <StretchHeading lines={["Hiring?", "Talk to me"]} />
          <p className="mt-6 max-w-[32rem] text-lg">
            I'm looking for frontend, backend (Node.js) or full-stack roles, and I can join immediately. I usually reply
            within a day.
          </p>
          <div className="mt-8 flex items-center gap-4 sm:gap-5">
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              width={960}
              height={960}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 object-cover object-top sm:h-40 sm:w-40"
            />
            <ul className="min-w-0">
              <li>
                <a href={`mailto:${profile.email}`} className="link inline-flex min-h-11 items-center break-all">
                  {profile.email}
                </a>
              </li>
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone}`} className="link inline-flex min-h-11 items-center">
                    {profile.phone}
                  </a>
                </li>
              )}
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 font-semibold">
          <label className="block">
            Your name
            <input name="name" required autoComplete="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            Your email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block">
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>

          {/* Honeypot (hidden from people and screen readers) */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <button type="submit" disabled={status === "sending"} className="btn btn-ink disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p aria-live="polite" className="min-h-[1.6em]">
            {status === "sent" && "Message sent. I'll reply to the email you gave."}
            {status === "opened" && "Your email app should open with the message filled in. Press send there."}
            {status === "error" && `The message didn't send. Try again, or email ${profile.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
