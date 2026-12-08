import React from "react";
import Image from "next/image";

interface BeejomLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Official Beejom hand-drawn seed emblem + wordmark.
 * - "dark": black ink & earth/mustard/leaf fill for Warm Ivory / light surfaces.
 * - "light": Warm Ivory ink & vivid seed fill for dark hero / bark footer surfaces.
 */
export function BeejomLogo({ variant = "dark", className = "h-[52px] w-auto md:h-[56px]" }: BeejomLogoProps) {
  const src = variant === "light" ? "/images/beejom-logo-light.png" : "/images/beejom-logo.png";

  return (
    <Image
      src={src}
      alt="Beejom"
      width={484}
      height={504}
      decoding="sync"
      priority
      className={`object-contain select-none ${className}`}
    />
  );
}
