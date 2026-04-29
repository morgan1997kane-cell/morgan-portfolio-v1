"use client";

import type { ProjectInfo } from "@/lib/asset-organizer/types";

type ProjectInfoFormProps = {
  value: ProjectInfo;
  onChange: (value: ProjectInfo) => void;
};

export function ProjectInfoForm({ value, onChange }: ProjectInfoFormProps) {
  const updateField = (field: keyof ProjectInfo, nextValue: string) => {
    onChange({
      ...value,
      [field]: nextValue
    });
  };

  return (
    <section className="grid gap-3 rounded-lg border hairline bg-graphite/45 p-4 shadow-media backdrop-blur md:grid-cols-[1fr_0.8fr_0.7fr] md:p-5">
      <label className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.22em] text-steel">
          项目标题 <span className="text-steel/60">Project Title</span>
        </span>
        <input
          className="w-full rounded-md border hairline bg-ink/70 px-3 py-3 text-sm text-mist outline-none transition focus:border-signal/60"
          onChange={(event) => updateField("title", event.target.value)}
          value={value.title}
        />
      </label>
      <label className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.22em] text-steel">
          项目标识 <span className="text-steel/60">Project Slug</span>
        </span>
        <input
          className="w-full rounded-md border hairline bg-ink/70 px-3 py-3 text-sm text-mist outline-none transition focus:border-signal/60"
          onChange={(event) => updateField("slug", event.target.value)}
          value={value.slug}
        />
      </label>
      <label className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.22em] text-steel">
          项目分类 <span className="text-steel/60">Category</span>
        </span>
        <input
          className="w-full rounded-md border hairline bg-ink/70 px-3 py-3 text-sm text-mist outline-none transition focus:border-signal/60"
          onChange={(event) => updateField("category", event.target.value)}
          value={value.category}
        />
      </label>
      <label className="space-y-2 md:col-span-3">
        <span className="text-[11px] uppercase tracking-[0.22em] text-steel">
          项目备注 <span className="text-steel/60">Short Note</span>
        </span>
        <textarea
          className="min-h-24 w-full resize-y rounded-md border hairline bg-ink/70 px-3 py-3 text-sm leading-6 text-mist outline-none transition focus:border-signal/60"
          onChange={(event) => updateField("note", event.target.value)}
          value={value.note}
        />
      </label>
    </section>
  );
}
