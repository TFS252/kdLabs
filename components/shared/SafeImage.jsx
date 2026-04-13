"use client";

import Image from "next/image";
import { useState } from "react";

export default function SafeImage({
  src,
  alt,
  className,
  fill,
  sizes,
  ...props
}) {
  const [error, setError] = useState(false);

  // Normalize the image URL
  let imageUrl = src;
  if (src && typeof src === "string") {
    const trimmed = src.trim();
    if (trimmed === "") {
      imageUrl = null;
    } else if (!trimmed.startsWith("/") && !trimmed.startsWith("http")) {
      // If it's just a filename like "abc", construct the API path
      imageUrl = `/api/image/${trimmed}`;
    }
  } else {
    imageUrl = null;
  }

  const isValid = imageUrl && imageUrl !== "";

  if (!isValid || error) {
    return (
      <div
        className={`bg-(--color-bg-elevated) rounded-lg flex items-center justify-center text-xl ${className || "w-full h-full"}`}
      >
        🏷️
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <Image
        src={imageUrl}
        alt={alt || "Category image"}
        fill={fill}
        sizes={sizes}
        className="object-cover rounded-lg"
        onError={() => setError(true)}
        {...props}
      />
    </div>
  );
}
