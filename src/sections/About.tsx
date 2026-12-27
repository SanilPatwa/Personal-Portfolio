import { StretchHeading } from "../components/StretchHeading";
import { about, profile } from "../data";

export function About() {
  return (
    <section id="about" className="bg-mat text-white">
      <div className="relative z-[2] grid lg:grid-cols-2">
        <img
          src={profile.workPhoto}
          alt={profile.workPhotoAlt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-full w-full object-cover object-[35%_30%] lg:aspect-auto lg:min-h-[44rem]"
        />
        <div className="flex flex-col justify-center px-5 py-16 md:px-12 md:py-24 lg:pr-[max(3rem,calc((100vw-77.5rem)/2))] lg:pl-16">
          <StretchHeading lines={["From circuits", "to software"]} className="text-[clamp(min(2.1rem,8.8vw),4.2vw,3.9rem)]" />
          <div className="mt-8 max-w-[34rem] space-y-5 text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
