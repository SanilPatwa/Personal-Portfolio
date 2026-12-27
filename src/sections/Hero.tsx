import { Breadboard } from "../components/Breadboard";
import { profile } from "../data";

export function Hero() {
  return (
    <section aria-label="Introduction" className="isolate bg-mat pb-20 text-white md:pb-24">
      <Breadboard />
      <div className="wrap z-20 grid items-start gap-x-14 gap-y-7 pt-5 lg:grid-cols-[1.5fr_1fr]">
        <h1 className="display text-[clamp(1.75rem,3.4vw,3rem)]">
          <span className="sr-only">{profile.name}. </span>
          <span className="block">Full-stack developer,</span> <span className="block">trained on circuits</span>
        </h1>
        <div>
          <p className="max-w-[34rem] text-lg">
            I build web apps with React, TypeScript, Node.js, PostgreSQL and MongoDB. I'm based in {profile.location}, open to
            remote work or relocation, and can start immediately.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-yellow">
              See my projects
            </a>
            <a href={profile.resume} download className="btn btn-line">
              Download resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
