"use client";

import { useRef, useState } from "react";

type FileDropzoneProps = {
  onFilesSelected: (files: File[]) => void;
};

const ACCEPTED_TYPES = ".jpg,.jpeg,.png,.webp,.gif,.mp4,.mov,.m4v,.webm";

export function FileDropzone({ onFilesSelected }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) {
      return;
    }

    onFilesSelected(Array.from(fileList));
  };

  return (
    <section
      className={`rounded-lg border border-dashed p-5 transition md:p-8 ${
        isDragging
          ? "border-signal/70 bg-signal/10 shadow-[0_0_48px_rgba(125,211,252,0.14)]"
          : "hairline bg-graphite/35"
      }`}
      onDragEnter={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setIsDragging(false);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <input
        accept={ACCEPTED_TYPES}
        className="hidden"
        multiple
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
        ref={inputRef}
        type="file"
      />
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-steel">导入素材 / Import Assets</p>
          <h2 className="mt-3 text-2xl font-semibold text-mist md:text-3xl">拖拽素材到这里</h2>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-steel">Drop images and videos here</p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-steel">
            支持 JPG、PNG、WEBP、GIF、MP4、MOV、M4V 与 WEBM。部分视频格式可能无法在浏览器中预览，但仍可参与整理和导出。
            <span className="block text-xs text-steel/70">
              Some video formats may not preview in-browser, but they can still be organized and exported.
            </span>
          </p>
        </div>
        <button
          className="interactive-button rounded-md border hairline bg-mist px-5 py-3 text-sm font-semibold text-ink"
          onClick={() => inputRef.current?.click()}
          type="button"
        >
          选择文件
          <span className="ml-2 text-xs font-medium opacity-65">Choose Files</span>
        </button>
      </div>
    </section>
  );
}
