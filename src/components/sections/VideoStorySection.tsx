import { Maximize2, Minimize2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import celebrationVideo from "@/assets/video.mp4";

function formatVideoTime(value: number) {
  if (!Number.isFinite(value)) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function VideoStorySection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const syncFullscreenState = () => setIsFullscreen(document.fullscreenElement === videoFrameRef.current);
    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () => document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const seekVideo = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value;
    setCurrentTime(value);
  };

  const toggleFullscreen = () => {
    const frame = videoFrameRef.current;
    if (!frame) return;

    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (frame.requestFullscreen) {
      void frame.requestFullscreen();
    }
  };

  return (
    <section className="bg-warm-peach/35 py-20 md:py-28">
      <div className="editorial-container">
        <div className="grid overflow-hidden bg-royal-maroon shadow-[0_20px_55px_rgba(38,9,18,.16)] lg:grid-cols-[.84fr_1.16fr]">
          <div className="flex flex-col justify-center p-8 text-warm-ivory sm:p-10 lg:p-14">
            <p className="editorial-kicker !text-warm-peach">Video stories</p>
            <h2 className="mt-5 max-w-lg font-heading text-4xl font-semibold leading-[1.05] text-warm-ivory sm:text-5xl">
              Crafted with detail. Celebrated with feeling.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-warm-ivory/75 sm:text-base">
              Rich design, thoughtful planning, and advanced high-quality services come together in every celebration we create. From the first visual concept to the final guest experience, our team makes every detail feel effortless and personal.
            </p>

            <div className="mt-9 grid gap-5 border-t border-warm-ivory/15 pt-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div>
                <p className="font-heading text-2xl text-terracotta">01</p>
                <p className="mt-2 text-sm font-semibold text-warm-ivory">Rich, original design</p>
                <p className="mt-1 text-xs leading-5 text-warm-ivory/60">A visual world shaped around your story.</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-terracotta">02</p>
                <p className="mt-2 text-sm font-semibold text-warm-ivory">Seamless execution</p>
                <p className="mt-1 text-xs leading-5 text-warm-ivory/60">Every cue, vendor, and detail in sync.</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-terracotta">03</p>
                <p className="mt-2 text-sm font-semibold text-warm-ivory">Memories that last</p>
                <p className="mt-1 text-xs leading-5 text-warm-ivory/60">Moments designed to be felt and remembered.</p>
              </div>
            </div>
          </div>

          <div className="bg-royal-maroon p-0 sm:p-3 lg:p-5">
            <div ref={videoFrameRef} className="relative aspect-video overflow-hidden bg-royal-maroon shadow-[0_12px_35px_rgba(0,0,0,.28)]">
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-contain"
                style={{ transform: "scale(3.15)" }}
                playsInline
                preload="metadata"
                onClick={toggleVideo}
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                onEnded={() => setIsPlaying(false)}
                aria-label="Good Vision Events Management celebration story"
              >
                <source src={celebrationVideo} type="video/mp4" />
                Your browser does not support the video element.
              </video>

              {!isPlaying && (
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label="Play celebration story"
                  className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-warm-ivory text-royal-maroon shadow-xl transition hover:scale-105 hover:bg-white"
                >
                  <Play className="ml-1 h-5 w-5 fill-current" aria-hidden="true" />
                </button>
              )}

              <div className="absolute inset-x-0 bottom-0 z-10 bg-royal-maroon/85 px-3 pb-3 pt-4 backdrop-blur-sm sm:px-4">
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(event) => seekVideo(Number(event.target.value))}
                  aria-label="Video progress"
                  className="mb-2 h-1 w-full cursor-pointer accent-terracotta"
                />
                <div className="flex items-center gap-3 text-warm-ivory">
                  <button type="button" onClick={toggleVideo} aria-label={isPlaying ? "Pause video" : "Play video"} className="transition hover:text-terracotta">
                    {isPlaying ? <Pause className="h-4 w-4 fill-current" aria-hidden="true" /> : <Play className="h-4 w-4 fill-current" aria-hidden="true" />}
                  </button>
                  <span className="text-[11px] tabular-nums text-warm-ivory/75">
                    {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
                  </span>
                  <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? "Return video to website" : "View video fullscreen"} className="ml-auto transition hover:text-terracotta">
                    {isFullscreen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
              </div>
            </div>
            <p className="px-1 pt-4 text-[10px] font-semibold uppercase tracking-[.18em] text-warm-ivory/50">
              A celebration by Good Vision Events Management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
