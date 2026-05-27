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
  const leadMedia = mediaGallery[0];
  const supportingMedia = mediaGallery.slice(1);

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <div className="mb-8">
          <Link
            className="text-xs uppercase tracking-[0.24em] text-steel transition hover:text-mist"
            href={`/works/${category.slug}`}
          >
            Back To {category.subtitle}
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.28em] text-steel">{category.title}</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl">
              {entry.title}
            </h1>
            {entry.statement ? (
              <p className="mt-6 max-w-3xl text-lg leading-8 text-mist/90 sm:text-xl md:text-2xl">{entry.statement}</p>
            ) : null}
            <p className="mt-8 max-w-2xl text-base leading-8 text-steel">
              {entry.summary ?? entry.description}
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-lg border hairline px-5 py-5">
              <p className="mb-2 text-xs uppercase tracking-[0.22em] text-steel">我的职责</p>
              <p className="text-base leading-7 text-mist">{entry.role ?? "Visual Direction / 3D Motion"}</p>
            </div>
            {entry.responsibilities?.length ? (
              <div className="rounded-lg border hairline px-5 py-5">
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-steel">负责内容</p>
                <div className="space-y-2">
                  {entry.responsibilities.map((item) => (
                    <p className="text-sm leading-7 text-steel" key={item}>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="rounded-lg border hairline px-5 py-5">
              <p className="mb-3 text-xs uppercase tracking-[0.22em] text-steel">标签</p>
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
        {leadMedia?.type === "video" ? (
          <div className="media-frame aspect-[21/9] w-full overflow-hidden rounded-lg border hairline shadow-media">
            <video
              className="h-full w-full object-cover"
              controls
              playsInline
              poster={entry.coverImage}
              preload="metadata"
              src={leadMedia.src}
            />
          </div>
        ) : (
          <ImageLightbox
            alt={`${entry.title} hero`}
            imageClassName="object-contain bg-black"
            ratio="aspect-[21/9]"
            src={leadMedia?.src ?? entry.coverImage}
          />
        )}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-steel">项目媒体</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl lg:text-6xl">
              主视频与精选画面。
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-steel">
            集中呈现项目主视频、封面视觉与补充画面，用于快速判断项目的视觉方向、完成度和表达方式。
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {supportingMedia.map((item, index) => (
            <div className="space-y-4" key={`${item.src}-${index}`}>
              {item.type === "video" ? (
                <div className="media-frame aspect-[16/10] w-full overflow-hidden rounded-lg border hairline shadow-media">
                  <video
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    src={item.src}
                  />
                </div>
              ) : (
                <ImageLightbox alt={item.alt} ratio="aspect-[16/10]" src={item.src} />
              )}
              <p className="text-sm leading-7 text-steel">{item.alt}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28 lg:pb-32">
        <div className="grid gap-8 border-t hairline pt-10 md:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-steel">项目概览</p>
            <h2 className="text-2xl font-semibold leading-tight text-mist md:text-4xl lg:text-5xl">
              以最终画面、角色职责和关键媒体为核心。
            </h2>
          </div>
          <p className="text-base leading-8 text-steel">
            当前页面优先服务于浏览、评估和合作沟通。后续可继续补充过程帧、制作说明或更完整的项目背景。
          </p>
        </div>
      </section>

      <CTA />
    </main>
  );
}
