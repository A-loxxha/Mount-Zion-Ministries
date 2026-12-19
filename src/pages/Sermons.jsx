import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Keyboard } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const sermons = [
  { id: 1, series: 'Faith Series', title: 'Walking by Faith, Not by Sight', speaker: 'Pastor John Doe', date: '14 Dec 2026', image: 'https://picsum.photos/id/1015/600/800', link: '#' },
  { id: 2, series: 'Grace Series', title: 'Sufficient Grace', speaker: 'Pastor Jane Doe', date: '7 Dec 2026', image: 'https://picsum.photos/id/1018/600/800', link: '#' },
  { id: 3, series: 'Prayer Series', title: 'The Power of Persistent Prayer', speaker: 'Pastor John Doe', date: '30 Nov 2026', image: 'https://picsum.photos/id/1039/600/800', link: '#' },
  { id: 4, series: 'Purpose Series', title: 'Running Your Race', speaker: 'Guest Speaker', date: '23 Nov 2026', image: 'https://picsum.photos/id/1043/600/800', link: '#' },
  { id: 5, series: 'Faith Series', title: 'Hope in Difficult Seasons', speaker: 'Pastor Jane Doe', date: '16 Nov 2026', image: 'https://picsum.photos/id/1050/600/800', link: '#' },
  { id: 6, series: 'Family Series', title: 'Building a Home on the Rock', speaker: 'Pastor John Doe', date: '9 Nov 2026', image: 'https://picsum.photos/id/1062/600/800', link: '#' },
  { id: 7, series: 'Worship Series', title: 'A Heart of Thanksgiving', speaker: 'Guest Speaker', date: '2 Nov 2026', image: 'https://picsum.photos/id/1074/600/800', link: '#' },
];

export default function Sermons() {
  const swiperRef = useRef(null);

  return (
    <section className="sermons text-center">
      <div className="container">
        <p className="text-uppercase small mb-2" style={{ letterSpacing: '.3em', opacity: 0.7 }}>
          Latest messages
        </p>
        <h2 className="mb-0">Sermons</h2>
      </div>

      <Swiper
        className="sermonSwiper"
        modules={[EffectCoverflow, Pagination, Keyboard]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        speed={600}
        slideToClickedSlide={true}
        keyboard={{ enabled: true }}
        coverflowEffect={{
          rotate: 35,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
      >
        {sermons.map((s) => (
          <SwiperSlide key={s.id} className="sermon-card">
            <img src={s.image} alt={s.title} />
            <div className="sermon-info">
              <div className="sermon-series">{s.series}</div>
              <div className="sermon-title">{s.title}</div>
              <div className="sermon-meta">{s.speaker} · {s.date}</div>
              <a href={s.link} className="btn btn-light btn-sm mt-3 px-3">Watch</a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="d-flex justify-content-center gap-3">
        <button className="nav-btn" aria-label="Previous sermon" onClick={() => swiperRef.current?.slidePrev()}>&#8592;</button>
        <button className="nav-btn" aria-label="Next sermon" onClick={() => swiperRef.current?.slideNext()}>&#8594;</button>
      </div>
    </section>
  );
}