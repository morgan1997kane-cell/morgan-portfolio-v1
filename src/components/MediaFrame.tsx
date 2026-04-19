type MediaFrameProps = {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
};

export function MediaFrame({ src, alt, ratio = "aspect-[16/10]" }: MediaFrameProps) {
  return (
    <div className={`media-sheen ${ratio} w-full overflow-hidden rounded-lg border hairline shadow-media`}>
      <img className="h-full w-full object-cover" src={src} alt={alt} />
    </div>
  );
}
