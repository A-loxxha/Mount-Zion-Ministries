import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Keyboard } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import bish from "../assets/bish.png"
import Rev from "../assets/Rev.jpg"
import kibs from "../assets/kibs.png"
import jamo from "../assets/jamo.jpg"

const Bish = bish
const RevR = Rev
const Kibs = kibs
const Jamo = jamo

const sermons = [
  { id: 1, series: 'Faith Series', title: 'Walking by Faith, Not by Sight', speaker: 'Bishop Kiarie', date: '13 Dec 2026', image: Bish, link: '#' },
  { id: 2, series: 'Grace Series', title: 'Sufficient Grace', speaker: 'Reverend Jane', date: '6 Dec 2026', image: RevR, link: '#' },
  { id: 3, series: 'Prayer Series', title: 'The Power of Persistent Prayer', speaker: 'Reverend James', date: '29 Nov 2026', image: Jamo, link: '#' },
  { id: 4, series: 'Purpose Series', title: 'Running Your Race', speaker: 'Pastor Kibe', date: '22 Nov 2026', image: Kibs, link: '#' },
  { id: 5, series: 'Faith Series', title: 'Hope in Difficult Seasons', speaker: 'Pastor Mwangi', date: '15 Nov 2026', image: 'https://picsum.photos/id/1050/600/800', link: '#' },
  { id: 6, series: 'Family Series', title: 'Building a Home on the Rock', speaker: 'Bishop Kiarie', date: '8 Nov 2026', image: Bish, link: '#' },
  { id: 7, series: 'Worship Series', title: 'A Heart of Thanksgiving', speaker: 'Reverend James', date: '1 Nov 2026', image: Jamo, link: '#' },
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