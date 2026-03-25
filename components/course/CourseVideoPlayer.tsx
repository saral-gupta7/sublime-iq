"use client";

import { memo } from "react";

const CourseVideoPlayer = memo(
  ({ videoId, title }: { videoId: string | null; title: string }) => {
    if (!videoId) return null;

    const videoSrc = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;

    return (
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-lg">
        <div className="relative w-full pt-[56.25%]">
          <iframe
            key={videoSrc}
            src={videoSrc}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    );
  }
);

CourseVideoPlayer.displayName = "CourseVideoPlayer";

export default CourseVideoPlayer;
