import React, { useState } from "react";
import Picture from "./Picture";

/** Position of each photo, counted back from the front of the pile. */
const DEPTH = [
  "z-20 rotate-0 opacity-100",
  "z-10 rotate-[2.5deg] opacity-60",
  "z-0 -rotate-[2.5deg] opacity-40",
];

/** A pile of 3:2 photos. Clicking it brings the next one to the front. */
export default function PhotoStack({ photos, label }) {
  const [active, setActive] = useState(0);
  const count = photos.length;

  return (
    <button
      type="button"
      onClick={() => setActive((active + 1) % count)}
      aria-label={`${label}, photo ${active + 1} of ${count}: ${photos[active].alt}. Show next photo`}
      className="group relative block aspect-[3/2] w-full rounded-xl"
    >
      {photos.map((photo, i) => (
        <Picture
          key={photo.src}
          src={photo.src}
          alt=""
          sizes="(min-width: 1024px) 540px, 100vw"
          className={`absolute inset-0 h-full w-full rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/10 transition duration-500 ${
            DEPTH[(i - active + count) % count] ?? "z-0 opacity-0"
          }`}
        />
      ))}
      <span className="absolute bottom-3 right-3 z-30 rounded-full bg-black/70 px-3 py-1 text-sm text-white transition-colors group-hover:bg-black">
        {active + 1} / {count}
      </span>
    </button>
  );
}
