"use client";

import Image from "next/image";
import { useState } from "react";

type VideoCardProps = {
  src: string;
  poster: string;
  quote: string;
  name: string;
  role: string;
};

export function VideoCard({ src, poster, quote, name, role }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="overflow-hidden rounded-[28px] border border-line bg-surface">
      <div className="relative aspect-[9/16] bg-black">
        {playing ? (
          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
          >
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 block h-full w-full text-left"
            aria-label={`Play video from ${name}`}
          >
            <Image src={poster} alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
            <span className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-accent text-bg">
              <span className="ml-0.5 border-y-[7px] border-l-[11px] border-y-transparent border-l-bg" />
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
              <span className="block text-lg leading-snug font-medium text-white">“{quote}”</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-5 py-4">
        <p className="font-medium text-fg">{name}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{role}</p>
      </figcaption>
    </figure>
  );
}
