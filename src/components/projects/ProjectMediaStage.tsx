import type { ProjectMedia, ProjectRecord } from "../../data/content";
import type { Dictionary, ProjectCopy } from "../../i18n/types";

export type MediaTab = "image" | "video";

interface CollapsedProjectPreviewProps {
  project: ProjectRecord;
  copy: ProjectCopy;
  labels: Dictionary["projects"];
  onExpand: () => void;
  onOpenVideo: () => void;
}

interface ExpandedProjectMediaProps {
  project: ProjectRecord;
  media: ProjectMedia;
  copy: ProjectCopy;
  labels: Dictionary["projects"];
  activeTab: MediaTab;
  onTabChange: (tab: MediaTab) => void;
}

export function CollapsedProjectPreview({
  project,
  copy,
  labels,
  onExpand,
  onOpenVideo,
}: CollapsedProjectPreviewProps) {
  if (project.media !== null) {
    const { media } = project;
    const hasVideo = typeof media.videoEmbedUrl === "string";

    return (
      <div className="border border-line bg-obsidian">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5 font-mono text-[11px] text-muted">
          <span className="inline-flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-accent" />
            <span className="truncate">{media.captionCode}</span>
          </span>
          {hasVideo ? (
            <button
              type="button"
              onClick={onOpenVideo}
              className="shrink-0 border border-line bg-carbon px-2 py-0.5 text-[10px] uppercase tracking-wider text-accent transition-colors duration-150 hover:border-accent hover:bg-accent hover:text-obsidian"
            >
              ▶ {labels.videoTab}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onExpand}
          aria-label={`${labels.viewDetails}: ${project.name}`}
          className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden bg-obsidian p-2 text-left"
        >
          <img
            src={media.imageSrc}
            alt={copy.imageAlt ?? project.name}
            width={media.imageWidth}
            height={media.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </button>
      </div>
    );
  }

  return (
    <div className="border border-line bg-obsidian">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-zinc-500" />
          <span className="uppercase tracking-wider">{labels.topologyLabel}</span>
        </span>
        <span>
          01 → {String(copy.architecture.length).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-col justify-between gap-4 p-4 md:min-h-[11rem] lg:min-h-[14.5rem]">
        <ol className="flex flex-wrap items-center gap-2">
          {copy.architecture.map((step, stepIndex) => (
            <li key={step} className="inline-flex items-center gap-2 font-mono text-xs">
              <span className="border border-line bg-carbon px-2.5 py-1.5 text-paper">
                <span className="text-accent">{String(stepIndex + 1).padStart(2, "0")}</span>
                <span className="ml-1.5">{step}</span>
              </span>
              {stepIndex < copy.architecture.length - 1 ? (
                <span aria-hidden="true" className="text-zinc-600">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-muted">
          <span className="uppercase tracking-wider text-accent">{labels.challengeLabel}: </span>
          <span>{copy.challenge}</span>
        </p>
      </div>
    </div>
  );
}

export function ExpandedProjectMedia({
  project,
  media,
  copy,
  labels,
  activeTab,
  onTabChange,
}: ExpandedProjectMediaProps) {
  const hasVideo = typeof media.videoEmbedUrl === "string" && typeof media.videoUrl === "string";
  const showVideo = hasVideo && activeTab === "video";

  return (
    <div className="border border-line bg-obsidian">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-xs">
        <span className="inline-flex items-center gap-2 text-muted">
          <span aria-hidden="true" className="h-2 w-2 bg-accent" />
          <span>{media.captionCode}</span>
        </span>
        {hasVideo ? (
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label={project.name} className="inline-flex border border-line">
              <button
                type="button"
                aria-pressed={!showVideo}
                onClick={() => onTabChange("image")}
                className={`px-2.5 py-1 uppercase tracking-wider transition-colors duration-150 ${
                  !showVideo ? "bg-accent text-obsidian" : "text-muted hover:text-paper"
                }`}
              >
                {labels.screenshotTab}
              </button>
              <button
                type="button"
                aria-pressed={showVideo}
                onClick={() => onTabChange("video")}
                className={`border-l border-line px-2.5 py-1 uppercase tracking-wider transition-colors duration-150 ${
                  showVideo ? "bg-accent text-obsidian" : "text-muted hover:text-paper"
                }`}
              >
                ▶ {labels.videoTab}
              </button>
            </div>
            <a
              href={media.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line px-2.5 py-1 uppercase tracking-wider text-accent transition-colors duration-150 hover:border-accent"
            >
              {labels.openYoutube} ↗
            </a>
          </div>
        ) : null}
      </div>

      {showVideo ? (
        <>
          <div className="aspect-video w-full bg-obsidian">
            <iframe
              src={media.videoEmbedUrl}
              title={`${project.name} — ${labels.videoTab}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2 font-mono text-xs text-muted">
            <span>{labels.videoFallback}</span>
            <a
              href={media.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              {labels.openYoutube} ↗
            </a>
          </div>
        </>
      ) : (
        <div className="bg-obsidian p-2 md:p-4">
          <img
            src={media.imageSrc}
            alt={copy.imageAlt ?? project.name}
            width={media.imageWidth}
            height={media.imageHeight}
            loading="lazy"
            decoding="async"
            className="mx-auto block h-auto max-h-[34rem] w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
