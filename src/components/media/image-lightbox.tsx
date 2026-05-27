"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type ImageLightboxProps = {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  imageClassName?: string;
};

export function ImageLightbox({
  src,
  alt,
  ratio = "aspect-[16/10]",
  className = "",
  imageClassName = "object-cover"
}: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        aria-label={`Open image: ${alt}`}
        className={`media-frame media-frame--button ${ratio} w-full overflow-hidden rounded-lg border hairline shadow-media ${className}`}
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <img className={`h-full w-full ${imageClassName}`} src={src} alt={alt} />
      </button>

      {isOpen && isMounted
        ? createPortal(
        <div
          aria-label="Image preview"
          aria-modal="true"
          className="image-lightbox"
          onClick={() => setIsOpen(false)}
          role="dialog"
        >
          <button
            aria-label="Close image preview"
            className="image-lightbox__close"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            Close
          </button>
          <img
            alt={alt}
            className="image-lightbox__image"
            onClick={(event) => event.stopPropagation()}
            src={src}
          />
          <p className="image-lightbox__caption">{alt}</p>
        </div>,
          document.body
        )
        : null}
    </>
  );
}
