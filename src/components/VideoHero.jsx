import { useEffect, useRef } from 'react';

export default function VideoHero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section className="video-hero">
      <video
        ref={videoRef}
        className="video-hero__video"
        src={`${import.meta.env.BASE_URL}videos/hero.mp4`}
        poster="/videos/churchZion.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="video-hero__overlay" />

      <div className="video-hero__content container">
        <p className="video-hero__eyebrow"></p>
        <h1 className="video-hero__title"></h1>
        <p className="video-hero__subtitle">
          Come and let us worship together
        </p>
        <div className="d-flex flex-wrap gap-3 justify-content-center">
          <a href="#" className="btn btn-outline-light px-4">Learn more</a>
        </div>
      </div>

      <div className="video-hero__caption">Mount Zion Ministries</div>
    </section>
  );
}