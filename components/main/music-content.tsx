const YOUTUBE_VIDEO_ID = '4BS4ZLtOBIA'

export const MusicContent = () => {
  return (
    <div className="mx-auto flex w-full max-w-[calc(100dvh*16/9)] flex-col gap-3">
      <span className="eyebrow text-primary border-primary/40 bg-primary/10 w-fit border px-3 py-1.5">
        Latest Release
      </span>

      <div className="border-border bg-card relative aspect-video w-full overflow-hidden border">
        <iframe
          title="ArkeA — Earthbound"
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          credentialless="true"
          allowFullScreen
        />
      </div>
    </div>
  )
}
