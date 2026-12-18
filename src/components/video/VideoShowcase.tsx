
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type SyntheticEvent,
} from "react";

import {
  MessageCircle,
  Volume2,
  VolumeX,
  Video,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import styles from "./VideoShowcase.module.css";

type Reel = {
  id: string;
  title: string;
  category: string;
  src: string;
};

const PREVIEW_START_SECONDS = 3;

const VIDEO_POSTER = "/CinematicShootbySwaruuLogo.png";

/* =====================================================
   BRANDED VIDEO LOADING OVERLAY
   ===================================================== */

function VideoLoadingOverlay({
  visible,
}: {
  visible: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`${styles.videoLoadingOverlay} ${
        visible
          ? styles.videoLoadingVisible
          : styles.videoLoadingHidden
      }`}
      style={{
        backgroundImage: `url("${VIDEO_POSTER}")`,
      }}
    />
  );
}

/* =====================================================
   COMPLETE VIDEO LIBRARY
   ===================================================== */

const allReels: Reel[] = [
  {
    id: "01",
    title: "Automotive Film",
    category: "CAR DELIVERY",
    src: "/videos/cars/car001.mp4",
  },
  {
    id: "02",
    title: "Automotive Moments",
    category: "CAR DELIVERY",
    src: "/videos/cars/car002.mp4",
  },
  {
    id: "07",
    title: "Bike Cinematic",
    category: "AUTOMOTIVE FILM",
    src: "/videos/cars/bike001.mp4",
  },
  {
    id: "08",
    title: "Car Delivery Story 03",
    category: "CAR DELIVERY",
    src: "/videos/cars/car003.mp4",
  },
  {
    id: "09",
    title: "Car Delivery Story 04",
    category: "CAR DELIVERY",
    src: "/videos/cars/car004.mp4",
  },
  {
    id: "10",
    title: "Car Delivery Story 05",
    category: "CAR DELIVERY",
    src: "/videos/cars/car005.mp4",
  },
  {
    id: "11",
    title: "Car Delivery Story 06",
    category: "CAR DELIVERY",
    src: "/videos/cars/car006.mp4",
  },
  {
    id: "03",
    title: "Event Highlights",
    category: "EVENT FILM",
    src: "/videos/events/event001.mp4",
  },
  {
    id: "05",
    title: "Celebration Film",
    category: "EVENT COVERAGE",
    src: "/videos/events/event002.mp4",
  },
  {
    id: "04",
    title: "Social Story",
    category: "CREATOR REEL",
    src: "/videos/reels/reels001.mp4",
  },
  {
    id: "06",
    title: "Vertical Story",
    category: "SHORT-FORM VIDEO",
    src: "/videos/reels/reels002.mp4",
  },
  {
    id: "12",
    title: "Wedding Highlights",
    category: "WEDDING FILM",
    src: "/videos/weddings/marrriage001.mp4",
  },
  {
    id: "13",
    title: "Wedding Decoration",
    category: "WEDDING FILM",
    src: "/videos/weddings/wedding_decoration.mp4",
  },
];

/* =====================================================
   FEATURED VIDEO SELECTION
   ===================================================== */

const featuredReelIds = ["01", "03", "04", "05", "12"];

const featuredReels = featuredReelIds
  .map((id) => allReels.find((reel) => reel.id === id))
  .filter((reel): reel is Reel => reel !== undefined);

const portfolioReels = allReels;

const fanSlots = [-2, -1, 0, 1, 2] as const;

function getPositionClass(slot: number) {
  switch (slot) {
    case -2:
      return styles.farLeft;
    case -1:
      return styles.nearLeft;
    case 1:
      return styles.nearRight;
    case 2:
      return styles.farRight;
    default:
      return styles.center;
  }
}

/* =====================================================
   FEATURED FIVE-CARD CAROUSEL
   ===================================================== */

type HeroReelCarouselProps = {
  activeIndex: number;
  onNext: () => void;
  onPrevious: () => void;
};

export function HeroReelCarousel({
  activeIndex,
  onNext,
  onPrevious,
}: HeroReelCarouselProps) {
  const [muted, setMuted] = useState(true);

  const [playingVideos, setPlayingVideos] = useState<
    Record<string, boolean>
  >({});

  const videoRefs = useRef<
    (HTMLVideoElement | null)[]
  >([]);

  const updateVideoState = useCallback(
    (id: string, playing: boolean) => {
      setPlayingVideos((previous) => {
        if (previous[id] === playing) {
          return previous;
        }

        return {
          ...previous,
          [id]: playing,
        };
      });
    },
    []
  );

  useEffect(() => {
    if (featuredReels.length !== 5) return;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      video.muted = index !== activeIndex || muted;

      video.play()?.catch(() => {
        updateVideoState(
          featuredReels[index].id,
          false
        );
      });
    });

    const timer = window.setTimeout(onNext, 5000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, muted, onNext, updateVideoState]);

  if (featuredReels.length !== 5) {
    return (
      <section className={styles.heroCarousel}>
        <p className={styles.carouselError}>
          Please select exactly five valid featured video IDs.
        </p>
      </section>
    );
  }

  return (
    <section className={styles.heroCarousel}>
      <div className={styles.carouselHeading}>
        <div>
          <p className={styles.eyebrow}>
            01 / FEATURED REELS
          </p>

          <h2>
            YOUR MOMENTS.
            <br />
            <span>IN MOTION.</span>
          </h2>
        </div>

        <div
          className={styles.carouselControls}
          aria-label="Featured reel navigation"
        >
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous featured reel"
          >
            <ArrowLeft size={19} />
          </button>

          <span>
            {String(activeIndex + 1).padStart(2, "0")} / 05
          </span>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next featured reel"
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>

      <div className={styles.fanStage}>
        {fanSlots.map((slot) => {
          const index =
            (activeIndex + slot + featuredReels.length) %
            featuredReels.length;

          const reel = featuredReels[index];
          const isActive = slot === 0;

          return (
            <article
              className={`${styles.fanCard} ${getPositionClass(
                slot
              )}`}
              key={reel.id}
            >
              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                className={styles.fanVideo}
                src={reel.src}
                poster={VIDEO_POSTER}
                autoPlay
                muted={!isActive || muted}
                loop
                playsInline
                preload="auto"
                onLoadStart={() =>
                  updateVideoState(reel.id, false)
                }
                onWaiting={() =>
                  updateVideoState(reel.id, false)
                }
                onSeeking={() =>
                  updateVideoState(reel.id, false)
                }
                onPause={() =>
                  updateVideoState(reel.id, false)
                }
                onError={() =>
                  updateVideoState(reel.id, false)
                }
                onPlaying={() =>
                  updateVideoState(reel.id, true)
                }
                onTimeUpdate={(
                  event: SyntheticEvent<HTMLVideoElement>
                ) => {
                  const video = event.currentTarget;

                  if (
                    !video.paused &&
                    !video.seeking &&
                    video.readyState >= 3
                  ) {
                    updateVideoState(reel.id, true);
                  }
                }}
              />

              <VideoLoadingOverlay
                visible={!playingVideos[reel.id]}
              />

              <div className={styles.fanGradient} />

              <div className={styles.fanInfo}>
                <span>{reel.category}</span>
                <strong>{reel.title}</strong>
                <small>SHOOT BY SWARUU</small>
              </div>

              {isActive && (
                <button
                  type="button"
                  className={styles.cardMuteButton}
                  onClick={() =>
                    setMuted((value) => !value)
                  }
                  aria-label={
                    muted
                      ? "Unmute centre video"
                      : "Mute centre video"
                  }
                >
                  {muted ? (
                    <VolumeX size={17} />
                  ) : (
                    <Volume2 size={17} />
                  )}

                  <span>
                    {muted ? "MUTED" : "SOUND ON"}
                  </span>
                </button>
              )}
            </article>
          );
        })}
      </div>

      <div className={styles.carouselActions}>
        <button
          type="button"
          className={styles.actionPill}
          onClick={() => setMuted((value) => !value)}
        >
          {muted ? (
            <VolumeX size={16} />
          ) : (
            <Volume2 size={16} />
          )}

          {muted ? "UNMUTE AUDIO" : "MUTE AUDIO"}
        </button>

        <a
          href="#packages"
          className={`${styles.actionPill} ${styles.darkPill}`}
        >
          <MessageCircle size={16} />
          BOOK A SHOOT
        </a>

        <a
          href="#projects"
          className={styles.actionPill}
        >
          <Video size={16} />
          ALL VIDEO PROJECTS
        </a>
      </div>
    </section>
  );
}

/* =====================================================
   LOWER MARQUEE VIDEO CARD
   ===================================================== */

type MarqueeVideoCardProps = {
  reel: Reel;
};

function MarqueeVideoCard({
  reel,
}: MarqueeVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isVisibleRef = useRef(false);
  const isPlayingRef = useRef(false);
  const isStartingRef = useRef(false);

  const [showPoster, setShowPoster] = useState(true);

  const startVideo = useCallback(() => {
    const video = videoRef.current;

    if (!video || !isVisibleRef.current) return;

    if (
      isPlayingRef.current ||
      isStartingRef.current
    ) {
      return;
    }

    if (video.readyState < 1) return;

    isStartingRef.current = true;
    video.muted = true;

    const targetTime =
      Number.isFinite(video.duration) &&
      video.duration > PREVIEW_START_SECONDS
        ? PREVIEW_START_SECONDS
        : 0;

    const playNow = () => {
      if (!isVisibleRef.current) {
        isStartingRef.current = false;
        return;
      }

      video
        .play()
        .then(() => {
          isStartingRef.current = false;

          if (!isVisibleRef.current) {
            video.pause();
            isPlayingRef.current = false;
            return;
          }

          isPlayingRef.current = true;
        })
        .catch(() => {
          isPlayingRef.current = false;
          isStartingRef.current = false;
          setShowPoster(true);
        });
    };

    if (
      Math.abs(video.currentTime - targetTime) > 0.15
    ) {
      setShowPoster(true);

      video.addEventListener(
        "seeked",
        playNow,
        { once: true }
      );

      video.currentTime = targetTime;
    } else {
      playNow();
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const visible = entry.isIntersecting;

          isVisibleRef.current = visible;

          if (visible) {
            if (
              video.networkState ===
              HTMLMediaElement.NETWORK_EMPTY
            ) {
              video.load();
            }

            startVideo();
          } else {
            video.pause();

            isPlayingRef.current = false;
            isStartingRef.current = false;

            setShowPoster(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [startVideo]);

  const handleEnded = () => {
    isPlayingRef.current = false;
    isStartingRef.current = false;

    setShowPoster(true);

    if (isVisibleRef.current) {
      startVideo();
    }
  };

  return (
    <article className={styles.marqueeCard}>
      <video
        ref={videoRef}
        className={styles.marqueeVideo}
        src={reel.src}
        poster={VIDEO_POSTER}
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={startVideo}
        onCanPlay={startVideo}
        onEnded={handleEnded}
        onLoadStart={() => setShowPoster(true)}
        onWaiting={() => setShowPoster(true)}
        onSeeking={() => setShowPoster(true)}
        onPause={() => {
          isPlayingRef.current = false;
          setShowPoster(true);
        }}
        onError={() => {
          isPlayingRef.current = false;
          isStartingRef.current = false;
          setShowPoster(true);
        }}
        onPlaying={() => {
          isPlayingRef.current = true;
          setShowPoster(false);
        }}
        onTimeUpdate={(event) => {
          const video = event.currentTarget;

          if (
            !video.paused &&
            !video.seeking &&
            video.readyState >= 3
          ) {
            setShowPoster(false);
          }
        }}
      />

      <VideoLoadingOverlay visible={showPoster} />

      <div className={styles.marqueeOverlay} />

      <div className={styles.marqueeInfo}>
        <span>{reel.category}</span>
        <strong>{reel.title}</strong>
      </div>
    </article>
  );
}

/* =====================================================
   INFINITE MARQUEE
   ===================================================== */

type MarqueeRowProps = {
  reels: Reel[];
  direction: "left" | "right";
};

function MarqueeRow({
  reels,
  direction,
}: MarqueeRowProps) {
  const [copies, setCopies] = useState(4);

  const viewportRef =
    useRef<HTMLDivElement | null>(null);

  const groupRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;

    if (!viewport || !group) return;

    const updateCopies = () => {
      const viewportWidth = viewport.clientWidth;

      const groupWidth =
        group.getBoundingClientRect().width;

      if (groupWidth <= 0) return;

      const requiredCopies = Math.max(
        2,
        Math.ceil(viewportWidth / groupWidth) + 1
      );

      setCopies((current) =>
        current === requiredCopies
          ? current
          : requiredCopies
      );
    };

    updateCopies();

    const observer = new ResizeObserver(
      updateCopies
    );

    observer.observe(viewport);
    observer.observe(group);

    return () => observer.disconnect();
  }, [reels]);

  if (reels.length === 0) return null;

  const trackStyle = {
    "--marquee-shift": `${100 / copies}%`,
    animationPlayState: "running",
  } as CSSProperties;

  return (
    <div
      className={styles.marqueeViewport}
      ref={viewportRef}
    >
      <div
        className={`${styles.marqueeTrack} ${
          direction === "left"
            ? styles.moveLeft
            : styles.moveRight
        }`}
        style={trackStyle}
      >
        {Array.from({ length: copies }).map(
          (_, copy) => (
            <div
              className={styles.marqueeGroup}
              key={copy}
              ref={
                copy === 0
                  ? groupRef
                  : undefined
              }
            >
              {reels.map((reel) => (
                <MarqueeVideoCard
                  key={`${copy}-${reel.id}`}
                  reel={reel}
                />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

/* =====================================================
   COMPLETE VIDEO PORTFOLIO
   ===================================================== */

export function ProjectsMarquee() {
  return (
    <section
      id="projects"
      className={styles.projectsSection}
    >
      <div className={styles.projectsHeading}>
        <div>
          <p className={styles.eyebrow}>
            02 / COMPLETE VIDEO PORTFOLIO
          </p>

          <h2>
            PROJECTS THAT
            <br />
            <span>SPEAK FOR THEMSELVES.</span>
          </h2>
        </div>

        <p>
          Explore our complete video collection.
          <br />
          Every reel plays automatically.
        </p>
      </div>

      <div className={styles.marqueeRows}>
        <MarqueeRow
          reels={portfolioReels}
          direction="left"
        />

        <MarqueeRow
          reels={[...portfolioReels].reverse()}
          direction="right"
        />
      </div>

      <div className={styles.projectsFooter}>
        <span>
          MADE TO BE WATCHED. CREATED TO BE SHARED.
        </span>
      </div>
    </section>
  );
}
