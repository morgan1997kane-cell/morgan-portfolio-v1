type MediaFrameProps = {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  mediaType?: "image" | "video";
  poster?: string;
  className?: string;
};

export function MediaFrame({
  src,
  alt,
  ratio = "aspect-[16/10]",
  mediaType = "image",
  poster,
  className = ""
}: MediaFrameProps) {
  return (
    <div className={`media-sheen ${ratio} w-full overflow-hidden rounded-lg border hairline shadow-media ${className}`}>
      {mediaType === "video" ? (
        <video
          className="h-full w-full object-cover"
          aria-label={alt}
          autoPlay
          loop
          muted
          playsInline
          poster={poster}
          preload="metadata"
          src={src}
        />
      ) : (
        <img className="h-full w-full object-cover" src={src} alt={alt} />
      )}
    </div>
  );
}
