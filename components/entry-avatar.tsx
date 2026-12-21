"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioEntry } from "@/lib/notion";

const botViewBoxes = new Map([
  ["/bots/gio.svg", "148.7 156.9 727.8 727.8"],
  ["/bots/mallmann.svg", "110.2 110.3 803.4 803.4"],
  ["/bots/nitro.svg", "110.9 110.9 802.2 802.2"],
  ["/bots/pokerbot.svg", "110.9 110.9 802.2 802.2"],
]);

export function EntryAvatar({ entry }: { entry: PortfolioEntry }) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const { avatar, projectLogo } = entry;
  const emoji = avatar && "emoji" in avatar ? avatar.emoji : null;
  const sources = [avatar && "src" in avatar && avatar.src, projectLogo, "/icon.svg"];
  const src = sources.find((url): url is string => !!url && !failedImages.includes(url));
  const viewBox = entry.type === "Bot" && src && botViewBoxes.get(src);

  if (viewBox && !emoji) {
    return (
      <svg aria-hidden="true" viewBox={viewBox} className="bot-art size-10 shrink-0 overflow-visible">
        <g className="bot-body">
          <use href={`${src}#body`} />
          <g className="bot-eyes" fill="#141414">
            <use href={`${src}#eyes`} />
            <use href={`${src}#reaction`} />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full font-semibold">
      {emoji || (src && (
        <Image
          key={src}
          unoptimized
          src={src}
          width={40}
          height={40}
          alt=""
          className={src === projectLogo ? "size-full object-contain" : "size-full object-cover"}
          onError={() => setFailedImages((failed) => [...failed, src])}
        />
      ))}
    </span>
  );
}
