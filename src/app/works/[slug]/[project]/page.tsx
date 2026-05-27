import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/CTA";
import { ImageLightbox } from "@/components/media/image-lightbox";
import { getLiveProjectParams, getProject } from "@/data/site";

export function generateStaticParams() {
  return getLiveProjectParams();
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string; project: string }>;
}) {
  const { slug, project } = await params;
  const projectData = getProject(slug, project);

  if (!projectData) {
    notFound();
  }

  const { category, project: entry } = projectData;
  const mediaGallery = entry.gallery?.length
    ? entry.gallery
    : entry.videoUrl
      ? [
          {
            type: "video" as const,
            src: entry.videoUrl,
            alt: `${entry.title} main video`
          },
          {
            type: "image" as const,
            src: entry.coverImage,
            alt: `${entry.title} cover image`
          }
        ]
      : [
          {
            type: "image" as const,
            src: entry.coverImage,
            alt: `${entry.title} cover image`
          }
        ];
  const leadVideo = mediaGallery.find((item) => item.type === "video");
  const galleryImages = mediaGallery.filter((item) => item.type === "image");

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <div className="mb-8">
          <Link
            className="text-xs uppercase tracking-[0.18em] text-steel transition hover:text-mist"
            href={`/works/${category.slug}`}
          >
            Back To {category.subtitle}
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.18em] text-steel">{category.subtitle}</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
              {entry.title}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-steel">{entry.description}</p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-lg border hairline px-5 py-5">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-steel">ROLE</p>
              <p className="text-base leading-7 text-mist">{entry.role ?? "Visual Direction / 3D Motion"}</p>
            </div>
            {entry.responsibilities?.length ? (
              <div className="rounded-lg border hairline px-5 py-5">
                <p className="mb-3 text-xs uppercase tracking-[0.16em] text-steel">FOCUS</p>
                <div className="flex flex-wrap gap-2">
                  {entry.responsibilities.map((item) => (
                    <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="rounded-lg border hairline px-5 py-5">
              <p className="mb-3 text-xs uppercase tracking-[0.16em] text-steel">TAGS</p>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span className="rounded-full bg-mist/7 px-3 py-1 text-xs text-steel" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24 lg:pb-28">
        <ImageLightbox
          alt={`${entry.title} main visual`}
          imageClassName="object-contain bg-black"
          ratio="aspect-[21/9]"
          src={entry.coverImage}
        />
        {leadVideo ? (
          <div className="media-frame mt-6 aspect-[21/9] w-full overflow-hidden rounded-lg border hairline shadow-media">
            <video
              className="h-full w-full object-cover"
              controls
              playsInline
              poster={entry.coverImage}
              preload="metadata"
              src={leadVideo.src}
            />
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-steel">PROJECT MEDIA</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl lg:text-6xl">
              Main Visual / Stills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel">Video / cover / selected frames.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {galleryImages.map((item, index) => (
            <div className="space-y-4" key={`${item.src}-${index}`}>
              <ImageLightbox alt={item.alt} ratio="aspect-[16/10]" src={item.src} />
              <p className="text-sm leading-7 text-steel">{item.alt}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28 lg:pb-32">
        <div className="grid gap-8 border-t hairline pt-10 md:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-steel">PROJECT NOTE</p>
            <h2 className="text-2xl font-semibold leading-tight text-mist md:text-4xl lg:text-5xl">
              Final visuals first.
            </h2>
          </div>
          <p className="text-base leading-8 text-steel">Role / tools / media are kept short for interview review.</p>
        </div>
      </section>

      <CTA />
    </main>
  );
}
