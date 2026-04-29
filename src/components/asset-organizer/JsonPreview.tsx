"use client";

import { slugifyTitle } from "@/lib/asset-organizer/rules";

type JsonPreviewProps = {
  value: unknown;
  slug: string;
  onActionComplete: (message: string) => void;
};

export function JsonPreview({ value, slug, onActionComplete }: JsonPreviewProps) {
  const jsonText = JSON.stringify(value, null, 2);

  const copyJson = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(jsonText);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = jsonText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }

      onActionComplete("已复制 project.json / JSON copied");
    } catch {
      onActionComplete("复制失败，请手动选择 JSON 文本 / Copy failed");
    }
  };

  const downloadJson = () => {
    const fileName = `${slugifyTitle(slug)}.project.json`;
    const objectUrl = URL.createObjectURL(new Blob([jsonText], { type: "application/json" }));
    const link = document.createElement("a");

    link.href = objectUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    onActionComplete(`已下载 ${fileName} / JSON downloaded`);
  };

  return (
    <section className="rounded-lg border hairline bg-black/70 p-4 shadow-media md:p-5">
      <div className="mb-4 flex flex-col gap-4 border-b hairline pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-steel">实时输出 / Live Output</p>
          <h2 className="mt-2 text-2xl font-semibold text-mist">项目结构预览</h2>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-steel">project.json Preview</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="interactive-button rounded-md border hairline px-3 py-2 text-xs font-semibold text-mist"
            onClick={copyJson}
            type="button"
          >
            复制 JSON <span className="ml-1 text-steel/70">Copy</span>
          </button>
          <button
            className="interactive-button rounded-md border hairline bg-mist px-3 py-2 text-xs font-semibold text-ink"
            onClick={downloadJson}
            type="button"
          >
            下载 project.json <span className="ml-1 opacity-65">Download</span>
          </button>
        </div>
      </div>
      <pre className="max-h-[42rem] overflow-auto rounded-md border hairline bg-ink/90 p-4 text-xs leading-6 text-mist">
        {jsonText}
      </pre>
    </section>
  );
}
